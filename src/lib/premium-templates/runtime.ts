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
/* Premium full-bleed hero for split / inset-media templates. */
.hero.ps-hero-cinematic{position:relative!important;display:flex!important;align-items:center!important;min-height:clamp(560px,86vh,860px)!important;padding:clamp(5rem,9vw,8rem) 0!important;overflow:hidden!important;isolation:isolate!important;background:#0b1220!important;color:#fff!important}
.hero.ps-hero-cinematic::after{content:""!important;position:absolute!important;inset:0!important;z-index:1!important;pointer-events:none!important;background:linear-gradient(100deg,rgba(6,10,18,.94) 0%,rgba(6,10,18,.82) 34%,rgba(6,10,18,.48) 66%,rgba(6,10,18,.20) 100%),radial-gradient(ellipse at 78% 42%,transparent 0%,rgba(6,10,18,.24) 100%)!important}
.hero.ps-hero-cinematic .ps-hero-media{position:absolute!important;inset:0!important;z-index:0!important;display:block!important;width:100%!important;max-width:none!important;height:100%!important;margin:0!important;transform:none!important;overflow:hidden!important}
.hero.ps-hero-cinematic .ps-hero-media > div,.hero.ps-hero-cinematic .ps-hero-media > div > div{position:static!important;display:block!important;width:100%!important;max-width:none!important;height:100%!important;max-height:none!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;transform:none!important;overflow:visible!important;animation:none!important}
.hero.ps-hero-cinematic .ps-hero-media > div::before,.hero.ps-hero-cinematic .ps-hero-media > div::after,.hero.ps-hero-cinematic .ps-hero-media > div > div::before,.hero.ps-hero-cinematic .ps-hero-media > div > div::after{display:none!important}
.hero.ps-hero-cinematic .ps-hero-media img{position:absolute!important;inset:0!important;z-index:0!important;display:block!important;width:100%!important;max-width:none!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center!important;opacity:1!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;margin:0!important;padding:0!important}
.hero.ps-hero-cinematic .ps-hero-media .hero__float,.hero.ps-hero-cinematic .ps-hero-media .float-badge,.hero.ps-hero-cinematic .ps-hero-media .hero-badge,.hero.ps-hero-cinematic .ps-hero-media .float-card,.hero.ps-hero-cinematic .ps-hero-media .result-card-float{display:none!important}
.hero.ps-hero-cinematic .blob{display:none!important}
.hero.ps-hero-cinematic .hero-grid,.hero.ps-hero-cinematic .hero__inner{position:static!important;z-index:auto!important;display:block!important;color:#fff!important}
.hero.ps-hero-cinematic .hero-grid > div:first-child,.hero.ps-hero-cinematic .hero__text{position:relative!important;z-index:2!important;max-width:720px!important}
.hero.ps-hero-cinematic h1{color:#fff!important;text-shadow:0 2px 26px rgba(0,0,0,.3)!important}
.hero.ps-hero-cinematic h1 em,.hero.ps-hero-cinematic h1 .grad-text,.hero.ps-hero-cinematic h1 .accent{color:#fde68a!important;-webkit-text-fill-color:#fde68a!important;background:none!important;text-shadow:0 2px 24px rgba(0,0,0,.25)!important}
.hero.ps-hero-cinematic .hero-copy,.hero.ps-hero-cinematic .hero__text{color:#fff!important}
.hero.ps-hero-cinematic .hero-sub,.hero.ps-hero-cinematic .hero__sub,.hero.ps-hero-cinematic .hero-copy p.sub,.hero.ps-hero-cinematic .hero-copy .lead,.hero.ps-hero-cinematic .lead,.hero.ps-hero-cinematic .sub{color:rgba(255,255,255,.9)!important}
.hero.ps-hero-cinematic .hero-sub strong,.hero.ps-hero-cinematic .hero__sub strong{color:#fff!important}
.hero.ps-hero-cinematic .kicker,.hero.ps-hero-cinematic .hero-kicker,.hero.ps-hero-cinematic .hero-badge,.hero.ps-hero-cinematic .hero__kicker{display:inline-flex!important;align-items:center!important;gap:.45rem!important;padding:.42rem .9rem!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:999px!important;background:rgba(255,255,255,.14)!important;color:#fff!important;line-height:1.15!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;text-shadow:none!important}
.hero.ps-hero-cinematic .kicker i,.hero.ps-hero-cinematic .hero-kicker i,.hero.ps-hero-cinematic .hero-badge i,.hero.ps-hero-cinematic .hero__kicker i{color:#fde68a!important}
.hero.ps-hero-cinematic .hero-meta,.hero.ps-hero-cinematic .hero-meta span,.hero.ps-hero-cinematic .hero-points,.hero.ps-hero-cinematic .hero-points span,.hero.ps-hero-cinematic .hero-trust,.hero.ps-hero-cinematic .hero-trust p,.hero.ps-hero-cinematic .hero-trust p strong{color:rgba(255,255,255,.9)!important}
.hero.ps-hero-cinematic .hero-meta i,.hero.ps-hero-cinematic .hero-points i,.hero.ps-hero-cinematic .hero-trust .chip i,.hero.ps-hero-cinematic .hero__chips i{color:#fde68a!important}
.hero.ps-hero-cinematic .chip,.hero.ps-hero-cinematic .hero__chips li{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:rgba(255,255,255,.26)!important;backdrop-filter:blur(8px)!important;-webkit-backdrop-filter:blur(8px)!important}
.hero.ps-hero-cinematic .btn-ghost,.hero.ps-hero-cinematic .btn-outline,.hero.ps-hero-cinematic .btn--ghost{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:rgba(255,255,255,.5)!important;backdrop-filter:blur(8px)!important;-webkit-backdrop-filter:blur(8px)!important}
.hero.ps-hero-cinematic .btn-ghost:hover,.hero.ps-hero-cinematic .btn-outline:hover,.hero.ps-hero-cinematic .btn--ghost:hover{background:rgba(255,255,255,.24)!important;color:#fff!important;border-color:#fff!important}
.hero.ps-hero-cinematic .btn:not(.btn-ghost):not(.btn-outline):not(.btn--ghost){box-shadow:0 14px 34px rgba(0,0,0,.28)!important}
@media (max-width:640px){.hero.ps-hero-cinematic{min-height:620px!important;padding:5rem 0!important}.hero.ps-hero-cinematic::after{background:linear-gradient(180deg,rgba(6,10,18,.92) 0%,rgba(6,10,18,.78) 45%,rgba(6,10,18,.58) 100%)!important}.hero.ps-hero-cinematic .hero-ctas,.hero.ps-hero-cinematic .hero__ctas{width:100%}}
</style>`

export function buildPremiumRuntimeScript(config: PremiumRuntimeConfig): string {
  const json = JSON.stringify(config).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
  const script = PREMIUM_RUNTIME_JS.replace('__PREMIUM_CONFIG__', json)
  return `<script id="premium-site-runtime">${script}</script>`
}
