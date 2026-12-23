// Injected runtime + editor layer for premium templates.
// The script runs once at the end of <body>, binds the listing's data onto the
// untouched template DOM, and exposes the same postMessage protocol the app's
// preview editor already uses (plus image/theme/product overrides).

import { PREMIUM_RUNTIME_JS } from './runtime-js'

export interface PremiumRuntimeConfig {
  tpl: {
    id: string
    demoBrand: string
    brandAliases: string[]
    demoCity: string
    demoPhones: string[]
    demoEmails: string[]
    demoAddresses: string[]
    accentVars: string[]
    extraPage: string
    pages: string[]
  }
  b: {
    name: string
    category: string
    subcategory: string
    city: string
    state: string
    address: string
    phone: string
    phoneDigits: string
    waDigits: string
    email: string
    website: string
    description: string
    initials: string
    mapQuery: string
  }
  copy: Record<string, string>
  texts: Record<string, string>
  images: Record<string, string>
  theme: Record<string, string>
  products: Array<{ name: string; price: string; details: string; image: string }>
  productOverrides: Record<string, string>
  heroImgs: string[]
  gallery: string[]
}

export const PREMIUM_RUNTIME_CSS = `<style id="premium-site-runtime-css">
.sf-vbadge,.sf-nav-note{display:none!important}
.ps-imgpop{position:fixed;z-index:2147483600;width:280px;max-width:calc(100vw - 16px);background:#111827;color:#fff;border-radius:10px;padding:10px;box-shadow:0 18px 45px rgba(0,0,0,.45);font:12px/1.4 -apple-system,'Segoe UI',Arial,sans-serif}
.ps-imgpop[hidden]{display:none!important}
.ps-imgpop .ps-ip-t{font-weight:700;margin-bottom:7px}
.ps-imgpop input[type=text]{width:100%;box-sizing:border-box;padding:7px 8px;border:1px solid #374151;border-radius:6px;background:#1f2937;color:#fff;font:12px/1.3 inherit;margin:6px 0}
.ps-imgpop button{font:600 11px/1.2 inherit;padding:7px 9px;border:0;border-radius:6px;cursor:pointer;background:#0d9488;color:#fff}
.ps-imgpop button.ps-ip-up{background:#374151;width:100%;margin-bottom:2px}
.ps-imgpop button.ps-ip-cancel{background:#4b5563}
.ps-imgpop .ps-ip-row{display:flex;gap:6px;margin-top:4px}
.ps-imgpop .ps-ip-row button{flex:1}
.ps-imgpop .ps-ip-msg{color:#fca5a5;margin-top:5px;font-size:11px}
html.site-editing [data-premium-copy],html.site-editing [data-premium-text],html.site-editing [data-premium-product] [data-premium-field]:not([data-premium-field="image"]){cursor:text;outline:1.5px dashed rgba(13,148,136,.45);outline-offset:3px;border-radius:3px;transition:background .15s ease,outline-color .15s ease}
html.site-editing [data-premium-copy]:hover,html.site-editing [data-premium-text]:hover,html.site-editing [data-premium-product] [data-premium-field]:not([data-premium-field="image"]):hover{background:rgba(13,148,136,.09);outline-color:#0d9488}
html.site-editing [contenteditable="true"]{outline:2px solid #0d9488!important;background:rgba(13,148,136,.12)!important}
html.site-editing img[data-premium-img-path],html.site-editing [data-premium-bg],html.site-editing [data-premium-product] img[data-premium-field="image"]{cursor:pointer;outline:2px dashed rgba(13,148,136,.45);outline-offset:-2px}
html.site-editing a[data-premium-copy^="nav"]{cursor:pointer;outline-style:dotted}
</style>`

export function buildPremiumRuntimeScript(config: PremiumRuntimeConfig): string {
  const json = JSON.stringify(config).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
  const script = PREMIUM_RUNTIME_JS.replace('__PREMIUM_CONFIG__', json)
  return `<script id="premium-site-runtime">${script}</script>`
}
