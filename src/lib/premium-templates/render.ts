// Pure renderer for the 61 premium single-file website templates.
//
// The template source HTML in public/premium-templates/<id>/index.html is
// never modified on disk. Rendering strips the template's built-in export
// editor, applies the listing's brand/contact/copy/content overrides and
// injects a small runtime + editor layer (inert until the host posts
// `site-edit-mode`) that keeps the original design untouched.
//
// Isomorphic: no fs / node APIs, so the browser wizard can render the same
// document it previews and the server can render the published route.

import {
  collectImages,
  escapeHtml,
  heroPicks,
  initials,
  safeColor,
  safeUrl,
  siteCopy,
  siteImageOverrides,
  siteProductOverrides,
  siteTextOverrides,
  siteThemeOverrides,
  type BusinessData
} from '../templates/shared'
import { premiumTemplateMeta } from './meta'
import { PREMIUM_RUNTIME_CSS, buildPremiumRuntimeScript, type PremiumRuntimeConfig } from './runtime'

export interface PremiumProduct {
  name: string
  price: string
  details: string
  image: string
}

export interface RenderPremiumOptions {
  templateId?: string
}

/** Parses Business.products into the normalised list the runtime binds. */
export function premiumProducts(business: BusinessData): PremiumProduct[] {
  const raw = String(business.products || '').trim()
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && typeof item === 'object')
      .slice(0, 12)
      .map((item) => {
        const row = item as Record<string, unknown>
        return {
          name: String(row.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 120),
          price: String(row.price ?? '').replace(/\s+/g, ' ').trim().slice(0, 80),
          details: String(row.details ?? row.description ?? '').replace(/\s+/g, ' ').trim().slice(0, 240),
          image: safeUrl(row.image ?? row.img)
        }
      })
  } catch {
    return []
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function replaceCaseAware(html: string, find: string, repl: string): string {
  const needle = String(find || '').trim()
  if (!needle || !repl) return html
  const re = new RegExp(escapeRegExp(needle), 'gi')
  return html.replace(re, (match) =>
    match === match.toUpperCase() && match !== match.toLowerCase() ? repl.toUpperCase() : repl
  )
}

function replaceAll(html: string, find: string, repl: string): string {
  const needle = String(find || '').trim()
  if (!needle) return html
  return html.split(needle).join(repl)
}

/** Removes one element (with nested same-name tags) whose opening tag matches `marker`. */
function removeElement(html: string, tag: string, marker: RegExp): string {
  let out = html
  for (let guard = 0; guard < 10; guard += 1) {
    const openRe = new RegExp(`<${tag}\\b[^>]*>`, 'gi')
    let found: RegExpExecArray | null = null
    let probe: RegExpExecArray | null
    while ((probe = openRe.exec(out))) {
      if (marker.test(probe[0])) {
        found = probe
        break
      }
    }
    if (!found) break
    const start = found.index
    const openEnd = start + found[0].length
    let end = -1
    if (tag === 'script' || tag === 'style') {
      const close = out.toLowerCase().indexOf(`</${tag}>`, openEnd)
      end = close === -1 ? out.length : close + tag.length + 3
    } else {
      const scanRe = new RegExp(`<\\/?${tag}\\b[^>]*>`, 'gi')
      scanRe.lastIndex = openEnd
      let depth = 1
      let m: RegExpExecArray | null
      while ((m = scanRe.exec(out))) {
        if (m[0].startsWith('</')) depth -= 1
        else if (!m[0].endsWith('/>')) depth += 1
        if (depth === 0) {
          end = m.index + m[0].length
          break
        }
      }
      if (end === -1) end = out.length
    }
    out = out.slice(0, start) + out.slice(end)
  }
  return out
}

/** Strips the template's built-in export editor UI + assets (source file stays untouched). */
export function stripPremiumEditorKit(html: string): string {
  let out = html
  out = removeElement(out, 'style', /id=["']sf-edit-css["']/i)
  out = removeElement(out, 'script', /id=["']sf-edit-js["']/i)
  out = removeElement(out, 'button', /id=["']sfEditBtn["']/i)
  out = removeElement(out, 'div', /id=["']sfEditBar["']/i)
  out = removeElement(out, 'div', /id=["']sfImgPop["']/i)
  out = removeElement(out, 'span', /class=["'][^"']*\bsf-vbadge\b/i)
  return out
}

function applyStaticReplacements(html: string, business: BusinessData, meta: NonNullable<ReturnType<typeof premiumTemplateMeta>>): string {
  const name = String(business.name || '').trim()
  const category = String(business.category || '').trim()
  const city = String(business.city || '').trim()
  const state = String(business.state || '').trim()
  const address = String(business.address || '').trim()
  const phone = String(business.phone || '').trim()
  const phoneDigits = phone.replace(/[^\d+]/g, '')
  const email = String(business.email || '').trim()
  const waDigits = String(business.whatsapp || phone || '').replace(/\D/g, '')
  let out = html

  // 1) Title + meta description.
  const pageTitle = [name || meta.demoBrand, category].filter(Boolean).join(' | ') + (city ? ` — ${city}` : '')
  if (/<title>[\s\S]*?<\/title>/i.test(out)) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`)
  } else {
    out = out.replace(/<head([^>]*)>/i, `<head$1><title>${escapeHtml(pageTitle)}</title>`)
  }
  const desc = (String(business.description || '').replace(/\s+/g, ' ').trim() || `${name}${category ? ` — ${category}` : ''}${city ? ` in ${city}` : ''}`).slice(0, 160)
  if (/<meta[^>]+name=["']description["'][^>]*>/i.test(out)) {
    out = out.replace(/<meta[^>]+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapeHtml(desc)}">`)
  } else {
    out = out.replace(/<\/head>/i, `<meta name="description" content="${escapeHtml(desc)}">\n</head>`)
  }

  // 2) Contact hrefs first so phone/email text replacement cannot break URLs.
  if (phoneDigits) {
    out = out.replace(/href=(["'])tel:[^"']*\1/gi, `href="tel:${phoneDigits}"`)
  }
  if (email) {
    out = out.replace(/href=(["'])mailto:[^"']*\1/gi, `href="mailto:${escapeHtml(email)}"`)
  }
  if (waDigits) {
    out = out.replace(/(wa\.me\/)\d+/gi, `$1${waDigits}`)
    out = out.replace(/(api\.whatsapp\.com\/send\?phone=)\d+/gi, `$1${waDigits}`)
  }

  // 3) Map embed query.
  const query = [address, city, state].filter(Boolean).join(', ')
  if (query) {
    const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
    out = out.replace(/https:\/\/www\.google\.com\/maps\?q=[^"'<>\s]*/gi, mapSrc.replace(/&/g, '&amp;'))
  }

  // 4) Demo contact strings.
  const addresses = [...meta.demoAddresses].sort((a, b) => b.length - a.length)
  if (address) {
    for (const value of addresses) {
      out = replaceAll(out, value, address)
      out = replaceAll(out, escapeHtml(value), escapeHtml(address))
    }
  }
  if (email) {
    for (const value of meta.demoEmails) out = replaceCaseAware(out, value, email)
  }
  if (phone) {
    const phones = [...meta.demoPhones].sort((a, b) => b.length - a.length)
    for (const value of phones) out = replaceAll(out, value, phone)
  }

  // 5) City then brand (word boundary so prose is not mangled, and the
  // business name itself is inserted last so it is never rewritten).
  if (city && meta.demoCity) {
    const re = new RegExp(`\\b${escapeRegExp(meta.demoCity)}\\b`, 'gi')
    out = out.replace(re, (match) =>
      match === match.toUpperCase() && match !== match.toLowerCase() ? city.toUpperCase() : city
    )
  }
  if (name) out = replaceCaseAware(out, meta.demoBrand, name)
  return out
}

function buildConfig(business: BusinessData, meta: NonNullable<ReturnType<typeof premiumTemplateMeta>>): PremiumRuntimeConfig {
  const images = collectImages(business)
  const picks = heroPicks(business)
  const heroImgs = Array.from(new Set([...picks, ...images])).slice(0, 8)
  const theme: Record<string, string> = {}
  const accent = meta.accentVars[0]
  if (accent) {
    const color = safeColor(business.themeColor, '')
    if (color && color.toLowerCase() !== '#0d9488') theme[accent] = color
  }
  for (const [key, value] of Object.entries(siteThemeOverrides(business))) theme[key] = value
  return {
    tpl: {
      id: meta.id,
      demoBrand: meta.demoBrand,
      brandAliases: meta.brandAliases,
      demoCity: meta.demoCity,
      demoPhones: [...meta.demoPhones].sort((a, b) => b.length - a.length),
      demoEmails: meta.demoEmails,
      demoAddresses: [...meta.demoAddresses].sort((a, b) => b.length - a.length),
      accentVars: meta.accentVars,
      extraPage: meta.extraPage,
      pages: meta.pages
    },
    b: {
      name: String(business.name || '').trim(),
      category: String(business.category || '').trim(),
      subcategory: String(business.subcategory || '').trim(),
      city: String(business.city || '').trim(),
      state: String(business.state || '').trim(),
      address: String(business.address || '').trim(),
      phone: String(business.phone || '').trim(),
      phoneDigits: String(business.phone || '').replace(/[^\d+]/g, ''),
      waDigits: String(business.whatsapp || business.phone || '').replace(/\D/g, ''),
      email: String(business.email || '').trim(),
      website: String(business.website || '').trim(),
      description: String(business.description || '').trim(),
      initials: initials(business.name || meta.demoBrand),
      mapQuery: [business.address, business.city, business.state].filter(Boolean).join(', ')
    },
    copy: siteCopy(business),
    texts: siteTextOverrides(business),
    images: siteImageOverrides(business),
    theme,
    products: premiumProducts(business),
    productOverrides: siteProductOverrides(business),
    heroImgs,
    gallery: Array.from(new Set([...images, ...picks])).slice(0, 24)
  }
}

/**
 * Renders a premium template for a business. `templateHtml` is the untouched
 * file from public/premium-templates/<id>/index.html.
 */
export function renderPremiumTemplate(
  templateHtml: string,
  business: BusinessData,
  opts: RenderPremiumOptions = {}
): string {
  const templateId = opts.templateId || business.template
  const meta = premiumTemplateMeta(templateId)
  if (!meta) return templateHtml
  let out = stripPremiumEditorKit(templateHtml)
  out = applyStaticReplacements(out, business, meta)
  const config = buildConfig(business, meta)
  const runtime = `${PREMIUM_RUNTIME_CSS}${buildPremiumRuntimeScript(config)}`
  if (/<\/body>/i.test(out)) out = out.replace(/<\/body>/i, `${runtime}</body>`)
  else out += runtime
  return out
}
