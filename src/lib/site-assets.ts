// Internet-sourced stock photos + design kit for the List Business AI builder.
//
// Photos come from Openverse's keyless API (primary) and Wikimedia Commons
// (fallback when Openverse rate-limits), filtered to licences that allow
// commercial use (CC0, public domain, CC BY, CC BY-SA). Selected photos are
// downloaded once into public/uploads/stock so the published website keeps
// loading them even if the upstream source is slow later. Every response also
// carries the design tokens for the chosen premium family so the wizard can
// show the template + asset kit that was applied.
//
// Network failure is never fatal: callers get an empty image list and the
// existing built-in default artwork remains the fallback.

import { createHash } from 'node:crypto'
import { access, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { familyFor } from './site-engine/families'

export interface StockPhoto {
  url: string
  sourceUrl: string
  title: string
  creator: string
  license: string
  licenseLabel: string
  licenseUrl: string
  landingUrl: string
  source: string
  width: number
  height: number
}

export interface SiteDesignKit {
  family: string
  label: string
  palette: {
    background: string
    surface: string
    ink: string
    accent: string
    muted: string
  }
  fonts: {
    heading: string
    body: string
    google: string
  }
}

export interface SiteAssetsResult {
  ok: boolean
  fallback: boolean
  source: string
  query: string
  images: StockPhoto[]
  design: SiteDesignKit
}

export interface SiteAssetsInput {
  archetype?: string | null
  category?: string | null
  subcategory?: string | null
  template?: string | null
}

const ARCHETYPE_QUERIES: Record<string, string> = {
  grocery: 'grocery store shelves',
  restaurant: 'indian restaurant food',
  'cafe-bakery': 'cafe coffee shop interior',
  sweets: 'indian sweets mithai',
  fashion: 'clothing boutique store',
  jewellery: 'gold jewellery',
  'beauty-salon': 'beauty salon interior',
  'spa-wellness': 'spa wellness massage',
  'gym-fitness': 'gym fitness equipment',
  doctors: 'doctor clinic medical',
  pharmacy: 'pharmacy medicine shelves',
  'home-services': 'home repair technician',
  'interior-design': 'modern living room interior',
  'construction-materials': 'construction building materials',
  'real-estate': 'modern apartment building',
  automobile: 'car repair garage',
  electronics: 'electronics store gadgets',
  'software-digital': 'software developer computer office',
  'b2b-industrial': 'industrial factory warehouse',
  'packaging-printing': 'packaging boxes printing',
  agriculture: 'farm field crops',
  logistics: 'delivery truck logistics',
  education: 'classroom students school',
  'travel-hotel': 'hotel lobby interior',
  'wedding-events': 'wedding decoration flowers',
  photography: 'camera photography studio',
  'professional-services': 'business meeting office',
  'finance-insurance': 'business finance office',
  'furniture-decor': 'furniture home decor',
  'laundry-cleaning': 'laundry clean clothes',
  pets: 'pet grooming dog',
  'books-sports': 'bookstore books shelves',
  'security-manpower': 'security guard service',
  'ngo-social': 'volunteers community service',
  other: 'small business storefront'
}

const CATEGORY_QUERIES: Record<string, string> = {
  'Grocery & Essentials': 'grocery store shelves',
  Restaurants: 'indian restaurant food',
  'Home Services': 'home repair technician',
  'Textiles & Apparel': 'clothing boutique store',
  'Food & Sweets': 'indian sweets mithai',
  'Food & Beverages': 'cafe coffee shop interior',
  Automobile: 'car repair garage',
  Electronics: 'electronics store gadgets',
  'Health & Wellness': 'spa wellness massage',
  'Handicrafts & Art': 'handmade artisan crafts',
  'Beauty & Personal Care': 'beauty salon interior',
  'Real Estate': 'modern apartment building',
  Doctors: 'doctor clinic medical',
  'Wedding Planning': 'wedding decoration flowers',
  Education: 'classroom students school',
  'Travel Booking': 'hotel lobby interior',
  'B2B Suppliers': 'industrial factory warehouse',
  'Repair Services': 'home repair technician',
  Other: 'small business storefront'
}

const ALLOWED_LICENSES = new Set(['cc0', 'pdm', 'by', 'by-sa'])
const LICENSE_LABELS: Record<string, string> = {
  cc0: 'CC0',
  pdm: 'Public Domain',
  by: 'CC BY',
  'by-sa': 'CC BY-SA'
}

const USER_AGENT = 'BusinessHubIndia/1.0 (stock image builder; https://businesshub.example)'
const CACHE_TTL_MS = 12 * 60 * 60 * 1000
const FAILURE_TTL_MS = 60 * 1000
const MAX_DOWNLOAD_BYTES = 6 * 1024 * 1024
const MAX_IMAGES = 8

interface OpenverseItem {
  id?: string
  title?: string
  creator?: string
  url?: string
  thumbnail?: string
  license?: string
  license_version?: string
  license_url?: string
  foreign_landing_url?: string
  source?: string
  width?: number
  height?: number
}

interface OpenverseResponse {
  result_count?: number
  results?: OpenverseItem[]
}

interface AssetsCacheEntry {
  expires: number
  images: StockPhoto[]
}

type AssetsGlobal = typeof globalThis & {
  __bhSiteAssetsCache?: Map<string, AssetsCacheEntry>
  __bhSiteAssetsInflight?: Map<string, Promise<StockPhoto[]>>
}

const assetsGlobal = globalThis as AssetsGlobal
if (!assetsGlobal.__bhSiteAssetsCache) assetsGlobal.__bhSiteAssetsCache = new Map()
if (!assetsGlobal.__bhSiteAssetsInflight) assetsGlobal.__bhSiteAssetsInflight = new Map()

function cleanText(value: unknown, max: number): string {
  return String(value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function queryFor(input: SiteAssetsInput): string {
  const archetype = String(input.archetype || '').trim()
  if (ARCHETYPE_QUERIES[archetype]) return ARCHETYPE_QUERIES[archetype]
  const category = String(input.category || '').trim()
  if (CATEGORY_QUERIES[category]) return CATEGORY_QUERIES[category]
  const subcategory = cleanText(input.subcategory, 60)
  if (subcategory && !/^(other|general|retail|wholesale|services?|store|shop|business)$/i.test(subcategory)) {
    return subcategory
  }
  return 'small business storefront'
}

/** Tokens for one of the five premium design families. */
export function buildDesignKit(family: string | null | undefined): SiteDesignKit {
  const tokens = familyFor(family || null, 'minimal-contemporary')
  return {
    family: tokens.id,
    label: tokens.label,
    palette: {
      background: tokens.bg,
      surface: tokens.surface,
      ink: tokens.ink,
      accent: tokens.accent,
      muted: tokens.muted
    },
    fonts: {
      heading: tokens.headingFont,
      body: tokens.bodyFont,
      google: tokens.fonts
    }
  }
}

function licenseLabel(license: string, version: string): string {
  const base = LICENSE_LABELS[license] || license.toUpperCase()
  if (!version || license === 'cc0' || license === 'pdm') return base
  if (license === 'by' || license === 'by-sa') return `${base} ${version}`
  return base
}

function isUsable(item: OpenverseItem): boolean {
  const url = String(item.url || '').trim()
  if (!/^https:\/\//i.test(url)) return false
  if (/\.(svg|gif)(\?|$)/i.test(url)) return false
  const license = String(item.license || '').toLowerCase()
  if (!ALLOWED_LICENSES.has(license)) return false
  const width = Number(item.width || 0)
  const height = Number(item.height || 0)
  if (width && height) {
    if (width < 800 || height < 500) return false
    const ratio = width / height
    if (ratio < 1.15 || ratio > 2.25) return false
  }
  return true
}

function rankScore(item: OpenverseItem): number {
  const license = String(item.license || '').toLowerCase()
  const source = String(item.source || '').toLowerCase()
  const width = Number(item.width || 0)
  let score = 0
  if (license === 'cc0' || license === 'pdm') score += 40
  else if (license === 'by') score += 30
  else score += 20
  if (source === 'stocksnap') score += 25
  else if (source === 'wikimedia') score += 20
  else if (source === 'flickr') score += 10
  if (width >= 1600) score += 15
  else if (width >= 1000) score += 10
  return score
}

function toPhoto(item: OpenverseItem): StockPhoto {
  const license = String(item.license || '').toLowerCase()
  const version = String(item.license_version || '')
  const title = cleanText(item.title, 90) || 'Stock photo'
  const creator = cleanText(item.creator, 60) || 'Openverse contributor'
  return {
    url: '',
    sourceUrl: String(item.url || ''),
    title,
    creator,
    license,
    licenseLabel: licenseLabel(license, version),
    licenseUrl: String(item.license_url || ''),
    landingUrl: String(item.foreign_landing_url || ''),
    source: String(item.source || 'openverse'),
    width: Number(item.width || 0),
    height: Number(item.height || 0)
  }
}

function imageExtension(buffer: Buffer, contentType: string): string | null {
  if (buffer.length < 12) return null
  const mime = contentType.split(';')[0].trim().toLowerCase()
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg'
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png'
  if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp'
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp' && (mime.includes('avif') || mime.includes('heic'))) return 'avif'
  return null
}

async function fileExists(target: string): Promise<boolean> {
  try {
    await access(target)
    return true
  } catch {
    return false
  }
}

async function cachePhoto(photo: StockPhoto): Promise<StockPhoto | null> {
  const digest = createHash('sha1').update(photo.sourceUrl).digest('hex').slice(0, 20)
  const dir = path.join(process.cwd(), 'public', 'uploads', 'stock')
  const candidates = ['jpg', 'png', 'webp', 'avif']
  for (const ext of candidates) {
    const filename = `${digest}.${ext}`
    if (await fileExists(path.join(dir, filename))) {
      return { ...photo, url: `/api/stock/${filename}` }
    }
  }
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    let res: Response
    try {
      res = await fetch(photo.sourceUrl, {
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT, Accept: 'image/avif,image/webp,image/jpeg,image/png,*/*;q=0.5' },
        cache: 'no-store'
      })
    } finally {
      clearTimeout(timer)
    }
    if (!res.ok) return null
    const contentType = res.headers.get('content-type') || ''
    if (!contentType.toLowerCase().startsWith('image/')) return null
    const declared = Number(res.headers.get('content-length') || 0)
    if (declared > MAX_DOWNLOAD_BYTES) return null
    const buffer = Buffer.from(await res.arrayBuffer())
    if (buffer.length > MAX_DOWNLOAD_BYTES || buffer.length < 1024) return null
    const ext = imageExtension(buffer, contentType)
    if (!ext) return null
    await mkdir(dir, { recursive: true })
    const filename = `${digest}.${ext}`
    await writeFile(path.join(dir, filename), buffer)
    return { ...photo, url: `/api/stock/${filename}` }
  } catch {
    return null
  }
}

interface WikimediaPage {
  title?: string
  index?: number
  imageinfo?: Array<{
    url?: string
    thumburl?: string
    descriptionurl?: string
    width?: number
    height?: number
    mime?: string
    extmetadata?: Record<string, { value?: unknown }>
  }>
}

interface WikimediaResponse {
  query?: { pages?: Record<string, WikimediaPage> }
}

function wikimediaLicense(shortName: string): { license: string; version: string; label: string } | null {
  const raw = cleanText(shortName, 60)
  const lower = raw.toLowerCase()
  if (!lower) return null
  if (/(^|[^a-z])(nc|nd)([^a-z]|$)/.test(lower) || lower.includes('noncommercial') || lower.includes('no derivative')) return null
  if (lower === 'cc0' || lower.startsWith('cc0 ')) return { license: 'cc0', version: '', label: 'CC0' }
  if (lower.includes('public domain') || lower === 'pdm' || lower === 'pd') {
    return { license: 'pdm', version: '', label: 'Public Domain' }
  }
  const match = /^cc[-\s]?by([-\s]?sa)?[-\s]?(\d+(?:\.\d+)?)?/.exec(lower)
  if (!match) return null
  const license = match[1] ? 'by-sa' : 'by'
  const version = match[2] || ''
  const label = `CC BY${match[1] ? '-SA' : ''}${version ? ` ${version}` : ''}`
  return { license, version, label }
}

function toWikimediaPhoto(page: WikimediaPage, query: string): Promise<StockPhoto | null> | null {
  const info = Array.isArray(page.imageinfo) ? page.imageinfo[0] : undefined
  if (!info) return null
  const title = cleanText(String(page.title || '').replace(/^File:/i, ''), 90) || 'Stock photo'
  if (/(logo|icon|map|diagram|chart|clipart|flag|coat of arms|screenshot)/i.test(title)) return null
  const mime = String(info.mime || '').toLowerCase()
  if (mime && !/^image\/(jpeg|png|webp)$/.test(mime)) return null
  const width = Number(info.width || 0)
  const height = Number(info.height || 0)
  if (width < 800 || height < 500) return null
  const ratio = width / height
  if (ratio < 1.15 || ratio > 2.25) return null
  const sourceUrl = String(info.thumburl || info.url || '').trim()
  if (!/^https:\/\//i.test(sourceUrl)) return null
  const meta = info.extmetadata || {}
  const licenseRaw = String(meta.LicenseShortName?.value ?? '')
  const lic = wikimediaLicense(licenseRaw)
  if (!lic) return null
  const artist = cleanText(meta.Artist?.value ?? meta.Credit?.value, 70)
  const creator = artist && !/^(unknown|anonymous)/i.test(artist) ? artist : 'Wikimedia Commons contributor'
  const licenseUrl = cleanText(meta.LicenseUrl?.value, 160) ||
    (lic.license === 'by' || lic.license === 'by-sa'
      ? `https://creativecommons.org/licenses/${lic.license}/${lic.version || '4.0'}/`
      : 'https://creativecommons.org/publicdomain/')
  return cachePhoto({
    url: '',
    sourceUrl,
    title,
    creator,
    license: lic.license,
    licenseLabel: lic.label,
    licenseUrl,
    landingUrl: String(info.descriptionurl || ''),
    source: 'wikimedia',
    width,
    height
  })
}

async function fetchWikimedia(query: string, limit: number): Promise<StockPhoto[]> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `filetype:bitmap ${query}`,
    gsrnamespace: '6',
    gsrlimit: '20',
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata|mime',
    iiurlwidth: '1600',
    format: 'json'
  })
  let payload: (WikimediaResponse & { error?: { code?: string; info?: string } }) | null = null
  let lastError = ''
  // Commons' search backend intermittently answers `cirrussearch-too-busy`;
  // two short backoff retries turn most of those into usable results.
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 400 * attempt))
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    try {
      const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, {
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        cache: 'no-store'
      })
      if (!res.ok) {
        lastError = `Wikimedia Commons responded ${res.status}`
        continue
      }
      const json = (await res.json()) as WikimediaResponse & { error?: { code?: string; info?: string } }
      if (json.error) {
        lastError = `Wikimedia Commons error ${json.error.code || 'unknown'}`
        continue
      }
      payload = json
      break
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
    } finally {
      clearTimeout(timer)
    }
  }
  if (!payload) throw new Error(lastError || 'Wikimedia Commons unavailable')
  const pages = Object.values(payload.query?.pages || {})
    .filter((page) => page && page.imageinfo && page.imageinfo.length > 0)
    .sort((a, b) => Number(a.index || 999) - Number(b.index || 999))
  const cached = await Promise.all(
    pages.slice(0, Math.min(limit + 6, 12)).map((page) => toWikimediaPhoto(page, query))
  )
  const unique: StockPhoto[] = []
  const seen = new Set<string>()
  for (const photo of cached) {
    if (!photo) continue
    const key = `${photo.title.toLowerCase()}|${photo.sourceUrl}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(photo)
    if (unique.length >= limit) break
  }
  return unique
}

async function fetchOpenverse(query: string, limit: number): Promise<StockPhoto[]> {
  const params = new URLSearchParams({
    q: query,
    license_type: 'commercial',
    page_size: '20',
    mature: 'false',
    aspect_ratio: 'wide'
  })
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  let res: Response
  try {
    res = await fetch(`https://api.openverse.org/v1/images/?${params.toString()}`, {
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      cache: 'no-store'
    })
  } finally {
    clearTimeout(timer)
  }
  if (!res.ok) throw new Error(`Openverse responded ${res.status}`)
  const payload = (await res.json()) as OpenverseResponse
  const items = Array.isArray(payload.results) ? payload.results.filter(isUsable) : []
  const unique: OpenverseItem[] = []
  const seen = new Set<string>()
  for (const item of items.sort((a, b) => rankScore(b) - rankScore(a))) {
    const key = `${item.id || ''}|${item.title || ''}|${item.url || ''}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(item)
    if (unique.length >= Math.min(limit + 2, 10)) break
  }
  const cached = await Promise.all(unique.slice(0, Math.min(limit, MAX_IMAGES)).map(async (item) => cachePhoto(toPhoto(item))))
  return cached.filter((photo): photo is StockPhoto => photo !== null)
}

async function fetchStockPhotos(query: string, limit: number): Promise<StockPhoto[]> {
  const photos: StockPhoto[] = []
  const seen = new Set<string>()
  const add = (list: StockPhoto[]) => {
    for (const photo of list) {
      if (!photo || seen.has(photo.sourceUrl)) continue
      seen.add(photo.sourceUrl)
      photos.push(photo)
      if (photos.length >= limit) return
    }
  }
  try {
    add(await fetchOpenverse(query, limit))
  } catch (err) {
    console.warn('[site-assets] Openverse failed:', err instanceof Error ? err.message : String(err))
  }
  // Wikimedia Commons is a keyless, rate-limit-friendly second source so a
  // 429 or partial result from Openverse never leaves the builder without art.
  if (photos.length < limit) {
    try {
      add(await fetchWikimedia(query, limit - photos.length))
    } catch (err) {
      console.warn('[site-assets] Wikimedia failed:', err instanceof Error ? err.message : String(err))
    }
  }
  return photos.slice(0, limit)
}

async function loadImages(input: SiteAssetsInput, limit: number): Promise<SectionAssets> {
  const query = queryFor(input)
  const max = Math.max(2, Math.min(limit || 6, MAX_IMAGES))
  const key = `${query.toLowerCase()}|${max}`
  const cache = assetsGlobal.__bhSiteAssetsCache as Map<string, AssetsCacheEntry>
  const cached = cache.get(key)
  if (cached && cached.expires > Date.now()) return { query, images: cached.images }

  const inflight = assetsGlobal.__bhSiteAssetsInflight as Map<string, Promise<StockPhoto[]>>
  let pending = inflight.get(key)
  if (!pending) {
    pending = fetchStockPhotos(query, max)
      .then((images) => {
        cache.set(key, { images, expires: Date.now() + (images.length > 0 ? CACHE_TTL_MS : FAILURE_TTL_MS) })
        return images
      })
      .catch((err) => {
        console.warn('[site-assets] stock fetch failed:', err instanceof Error ? err.message : String(err))
        cache.set(key, { images: [], expires: Date.now() + FAILURE_TTL_MS })
        return []
      })
      .finally(() => {
        inflight.delete(key)
      })
    inflight.set(key, pending)
  }
  const images = await pending
  return { query, images }
}

interface SectionAssets {
  query: string
  images: StockPhoto[]
}

/** Fetches licensed stock photos and the selected family's design tokens. */
export async function getSiteAssets(input: SiteAssetsInput & { limit?: number }): Promise<SiteAssetsResult> {
  const design = buildDesignKit(input.template)
  const { query, images } = await loadImages(input, input.limit || 6)
  return {
    ok: images.length > 0,
    fallback: images.length === 0,
    source: images.some((photo) => photo.source === 'openverse')
      ? (images.some((photo) => photo.source === 'wikimedia') ? 'openverse+wikimedia' : 'openverse')
      : (images.length > 0 ? 'wikimedia' : 'builtIn'),
    query,
    images,
    design
  }
}

export function isStockPhoto(value: unknown): value is StockPhoto {
  if (!value || typeof value !== 'object') return false
  const photo = value as Partial<StockPhoto>
  return typeof photo.url === 'string' && photo.url.startsWith('/api/stock/')
}
