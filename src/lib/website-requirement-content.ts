// Rule-based "inbuilt AI" content writer for the List Business wizard.
//
// The provider writes what they want their website to say (offers, delivery,
// appointments, wholesale, tone, etc.). This module reads that brief plus the
// business details and produces three complete, ready-to-apply content options.
// It is deterministic and runs fully offline — no external LLM key is used.

import type { SiteCopy, SiteStudio, SiteStudioFaq, SiteStudioPoint } from './templates/shared'
import {
  autoSiteContent,
  type AutoContent,
  type AutoContentInput,
  type AutoContentLink,
  type AutoContentOptions
} from './website-autocontent'
import { detectRequirementArchetype, directBusinessWebsite } from './site-engine/ai-director'
import { resolveBusinessType } from './business-database'

export interface RequirementContentInput extends AutoContentInput {
  /** Free-form brief typed by the provider (English or Hinglish). */
  requirement?: string | null
}

export type RequirementOptionId = 'trust' | 'action' | 'premium'

export interface RequirementContentOption {
  id: RequirementOptionId
  /** Short style name shown on the option card. */
  label: string
  /** What this option focuses on. */
  focus: string
  /** Requirement cues recognised in the provider's brief. */
  cues: string[]
  /** Business type recognised from the requirement / details. */
  detectedType?: string
  copy: SiteCopy
  ctaLabel: string
  ctaUrl: string
  cta2Label: string
  cta2Url: string
  links: AutoContentLink[]
  studio: SiteStudio
}

interface CueContext {
  name: string
  city: string
  contact: string
}

interface CueRule {
  id: string
  pattern: RegExp
  label: string
  highlightTitle: string
  highlightNote: (ctx: CueContext) => string
  faqQuestion: string
  faqAnswer: (ctx: CueContext) => string
}

const CUE_RULES: CueRule[] = [
  {
    id: 'delivery',
    pattern: /\b(home\s*delivery|delivery|deliver|doorstep|ghar\s*tak|ghar\s*par)\b/i,
    label: 'Home delivery',
    highlightTitle: 'Home delivery',
    highlightNote: (ctx) => `Home delivery is available — ${ctx.contact} to place your order.`,
    faqQuestion: 'Do you offer home delivery?',
    faqAnswer: (ctx) => `Yes, home delivery is available. ${capitalize(ctx.contact)} to place your order.`
  },
  {
    id: 'wholesale',
    pattern: /\b(wholesale|wholesaler|bulk|b2b|thok|trade|distributor|dealer|reseller)\b/i,
    label: 'Wholesale & bulk orders',
    highlightTitle: 'Wholesale & bulk orders',
    highlightNote: (ctx) => `Bulk and wholesale enquiries are welcome — ${ctx.contact} for pricing and availability.`,
    faqQuestion: 'Do you take wholesale or bulk orders?',
    faqAnswer: (ctx) => `Yes, wholesale and bulk orders are welcome. ${capitalize(ctx.contact)} with your requirement.`
  },
  {
    id: 'offers',
    pattern: /\b(offer|offers|discount|sale|deal|deals|coupon|combo|cashback|festive|festival|diwali|holi|tyohar|tyohaar)\b/i,
    label: 'Offers & festive deals',
    highlightTitle: 'Offers & deals',
    highlightNote: (ctx) => `Ask about current offers and combo deals — ${ctx.contact} for details.`,
    faqQuestion: 'Are there any current offers?',
    faqAnswer: (ctx) => `Yes — ${capitalize(ctx.contact)} to ask about the latest offers and deals.`
  },
  {
    id: 'booking',
    pattern: /\b(book|booking|appointment|appointments|reserve|reservation|schedule|slot|slots)\b/i,
    label: 'Easy booking',
    highlightTitle: 'Easy booking',
    highlightNote: (ctx) => `Book a slot in advance — ${ctx.contact} to confirm your appointment.`,
    faqQuestion: 'How can I book an appointment?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} to book a convenient slot in advance.`
  },
  {
    id: 'online',
    pattern: /\b(whatsapp|order\s+online|online\s+order|online\s+booking|chat|message\s+us)\b/i,
    label: 'WhatsApp / online orders',
    highlightTitle: 'Order on WhatsApp',
    highlightNote: (ctx) => `Send your order or enquiry on WhatsApp — ${ctx.contact} to get started.`,
    faqQuestion: 'Can I order or enquire on WhatsApp?',
    faqAnswer: (ctx) => `Yes, ${ctx.contact} on WhatsApp with your requirement and the team will help.`
  },
  {
    id: 'always-open',
    pattern: /\b(24\s*\/\s*7|24x7|round\s+the\s+clock|all\s+day|always\s+open|open\s+all\s+days)\b/i,
    label: 'Open 24/7',
    highlightTitle: 'Open 24/7',
    highlightNote: (ctx) => `Available round the clock — ${ctx.contact} anytime.`,
    faqQuestion: 'What are your opening hours?',
    faqAnswer: (ctx) => `We are available 24/7. ${capitalize(ctx.contact)} anytime.`
  },
  {
    id: 'fast',
    pattern: /\b(fast|quick|same[\s-]?day|urgent|express|jaldi|rapid)\b/i,
    label: 'Fast service',
    highlightTitle: 'Fast service',
    highlightNote: (ctx) => `Quick response and same-day support where possible — ${ctx.contact}.`,
    faqQuestion: 'How quickly can I get a response?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} — the team responds quickly and helps with urgent requests.`
  },
  {
    id: 'fresh',
    pattern: /\b(fresh|organic|natural|farm|homemade|home[\s-]?made|ghar\s*ka)\b/i,
    label: 'Fresh & natural',
    highlightTitle: 'Fresh & natural',
    highlightNote: (ctx) => `Fresh, carefully selected products — ${ctx.contact} to know today's availability.`,
    faqQuestion: 'Are your products fresh?',
    faqAnswer: (ctx) => `Yes, freshness is a priority. ${capitalize(ctx.contact)} to check today's availability.`
  },
  {
    id: 'premium',
    pattern: /\b(premium|luxury|elegant|exclusive|high[\s-]?end|royal|premium\s+quality)\b/i,
    label: 'Premium quality',
    highlightTitle: 'Premium quality',
    highlightNote: (ctx) => `Carefully chosen products and attentive service — ${ctx.contact} to know more.`,
    faqQuestion: 'What makes your offering premium?',
    faqAnswer: (ctx) => `Every detail is chosen with care. ${capitalize(ctx.contact)} to discuss your requirement.`
  },
  {
    id: 'value',
    pattern: /\b(affordable|budget|cheap|low\s*price|lowest\s*price|sasta|value|best\s*price|fair\s*price)\b/i,
    label: 'Fair pricing',
    highlightTitle: 'Fair pricing',
    highlightNote: (ctx) => `Honest, transparent pricing — ${ctx.contact} for a quote.`,
    faqQuestion: 'How can I get pricing?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} with your requirement for a clear, honest quote.`
  },
  {
    id: 'family',
    pattern: /\b(family|families|kids|children|group|groups)\b/i,
    label: 'Family friendly',
    highlightTitle: 'Family friendly',
    highlightNote: (ctx) => `A comfortable experience for families and groups — ${ctx.contact} to plan your visit.`,
    faqQuestion: 'Is this suitable for families?',
    faqAnswer: (ctx) => `Yes, families and groups are welcome. ${capitalize(ctx.contact)} to plan your visit.`
  },
  {
    id: 'custom',
    pattern: /\b(custom|customi[sz]ed|personalized|personalised|made\s+to\s+order|tailor|tailored|bespoke)\b/i,
    label: 'Custom orders',
    highlightTitle: 'Custom orders',
    highlightNote: (ctx) => `Custom and made-to-order requests are welcome — ${ctx.contact} to discuss details.`,
    faqQuestion: 'Do you accept custom orders?',
    faqAnswer: (ctx) => `Yes, custom orders are welcome. ${capitalize(ctx.contact)} with what you need.`
  },
  {
    id: 'trust',
    pattern: /\b(trust|trusted|genuine|reliable|bharosa|verified|quality|dependable)\b/i,
    label: 'Trusted quality',
    highlightTitle: 'Trusted quality',
    highlightNote: (ctx) => `Focused on dependable quality and service — ${ctx.contact} to know more.`,
    faqQuestion: 'Why should I choose you?',
    faqAnswer: (ctx) => `Customers value the dependable quality and friendly service. ${capitalize(ctx.contact)} to get started.`
  },
  {
    id: 'support',
    pattern: /\b(install|installation|repair|after[\s-]?sales|support|maintenance|service)\b/i,
    label: 'Service & support',
    highlightTitle: 'Service & support',
    highlightNote: (ctx) => `Helpful service and after-sales support — ${ctx.contact} for assistance.`,
    faqQuestion: 'Do you provide service and support?',
    faqAnswer: (ctx) => `Yes, service and support are available. ${capitalize(ctx.contact)} for assistance.`
  },
  {
    id: 'home-visit',
    pattern: /\b(home\s*visit|home\s*visits|on[\s-]?site|at\s+home|site\s*visit|doorstep\s+service|ghar\s*(par|pe|tak))\b/i,
    label: 'Home / on-site visits',
    highlightTitle: 'Home & on-site visits',
    highlightNote: (ctx) => `Home and on-site visits can be arranged — ${ctx.contact} to schedule.`,
    faqQuestion: 'Do you offer home or on-site visits?',
    faqAnswer: (ctx) => `Yes, home and on-site visits are available. ${capitalize(ctx.contact)} to schedule a convenient time.`
  },
  {
    id: 'warranty',
    pattern: /\b(warranty|guarantee|genuine|original|authori[sz]ed|branded|spare\s*parts)\b/i,
    label: 'Genuine parts & warranty',
    highlightTitle: 'Genuine parts & warranty support',
    highlightNote: (ctx) => `Genuine products and warranty support — ${ctx.contact} to know more.`,
    faqQuestion: 'Are the products genuine and covered by warranty?',
    faqAnswer: (ctx) => `Yes, genuine products with warranty support are available. ${capitalize(ctx.contact)} for details.`
  },
  {
    id: 'experienced',
    pattern: /\b(certified|experienced|qualified|expert|specialist|trained|professionals?|chartered\s+accountant|advocate|lawyer|doctor)\b/i,
    label: 'Experienced professionals',
    highlightTitle: 'Experienced & qualified team',
    highlightNote: (ctx) => `Work with an experienced, qualified team — ${ctx.contact} to get started.`,
    faqQuestion: 'Who will handle my requirement?',
    faqAnswer: (ctx) => `An experienced team handles every requirement. ${capitalize(ctx.contact)} to discuss your needs.`
  },
  {
    id: 'emi',
    pattern: /\b(emi|emis|instal?l?ments?|easy\s*finance|no[\s-]?cost\s*emi)\b/i,
    label: 'Easy EMI options',
    highlightTitle: 'Easy EMI options',
    highlightNote: (ctx) => `Ask about easy EMI and instalment options — ${ctx.contact} for details.`,
    faqQuestion: 'Are EMI or instalment options available?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} to check the EMI and instalment options available for your requirement.`
  },
  {
    id: 'free-consult',
    pattern: /\b(free\s+(consultation|consult|demo|estimate|quote|trial|delivery|home\s*visit|pickup)|no\s*charge)\b/i,
    label: 'Free consultation / estimate',
    highlightTitle: 'Free consultation & estimate',
    highlightNote: (ctx) => `Free consultation and estimate — ${ctx.contact} to share your requirement.`,
    faqQuestion: 'Is the consultation or estimate free?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} to share your requirement and ask about the free consultation or estimate.`
  },
  {
    id: 'online-class',
    pattern: /\b(online\s+(class|classes|course|courses|tuition|training|coaching|session|sessions))\b/i,
    label: 'Online classes & courses',
    highlightTitle: 'Online classes available',
    highlightNote: (ctx) => `Online classes and courses are available — ${ctx.contact} for details.`,
    faqQuestion: 'Are online classes available?',
    faqAnswer: (ctx) => `Yes, online classes are available. ${capitalize(ctx.contact)} to know the schedule and fees.`
  },
  {
    id: 'rental',
    pattern: /\b(rent|rental|rentals|lease|leasing|on\s+hire|hire)\b/i,
    label: 'Rental & leasing',
    highlightTitle: 'Rental & leasing options',
    highlightNote: (ctx) => `Rental and leasing options are available — ${ctx.contact} for availability.`,
    faqQuestion: 'Do you offer rental or leasing options?',
    faqAnswer: (ctx) => `Yes, rental and leasing options are available. ${capitalize(ctx.contact)} to check availability.`
  },
  {
    id: 'tax-compliance',
    pattern: /\b(gst|tax\s*filing|itr|income\s*tax|bookkeeping|accounting|audit|compliance|company\s*registration)\b/i,
    label: 'Tax & compliance support',
    highlightTitle: 'Tax, GST & compliance support',
    highlightNote: (ctx) => `Tax, GST and compliance support — ${ctx.contact} to discuss your requirement.`,
    faqQuestion: 'Do you help with GST, tax filing and compliance?',
    faqAnswer: (ctx) => `Yes, tax, GST and compliance support is available. ${capitalize(ctx.contact)} to share your requirement.`
  },
  {
    id: 'staffing',
    pattern: /\b(manpower|men\s*power|man\s*power|menpower|staffing|staff\s*supply|worker\s*supply|workforce|(?:labour|labor)\s*(?:supply|contract|contractor))\b/i,
    label: 'Manpower & staffing',
    highlightTitle: 'Manpower & staffing',
    highlightNote: (ctx) => `Trained staff supplied for offices, societies, shops and events — ${ctx.contact} to share your requirement.`,
    faqQuestion: 'How do I request staff or manpower?',
    faqAnswer: (ctx) => `${capitalize(ctx.contact)} with the role, headcount, shift timings and start date to get a staffing plan.`
  }
]

const STOP_WORDS = new Set([
  'about', 'after', 'also', 'and', 'are', 'aur', 'banana', 'bana', 'banaa', 'bhi', 'busy',
  'chahiye', 'chahie', 'clean', 'color', 'colour', 'content', 'design', 'dikhana', 'for',
  'from', 'have', 'into', 'just', 'karna', 'kar', 'ke', 'ki', 'ko', 'liye', 'look', 'make',
  'mera', 'meri', 'mujhe', 'my', 'need', 'new', 'nice', 'page', 'please', 'site', 'should',
  'show', 'simple', 'style', 'template', 'that', 'the', 'this', 'use', 'want', 'website',
  'with', 'would', 'your', 'add', 'include', 'modern', 'bright', 'good', 'best'
])

function clean(value: unknown, max = 400): string {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function capitalize(value: string): string {
  const text = clean(value)
  if (!text) return ''
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`
}

function cueContext(input: RequirementContentInput): CueContext {
  const name = clean(input.name, 120) || 'Our team'
  const city = clean(input.city, 80)
  const phone = clean(input.phone, 30)
  const whatsapp = clean(input.whatsapp, 30)
  const email = clean(input.email, 160)
  const contact = phone
    ? `call ${phone}`
    : whatsapp
      ? `message ${whatsapp} on WhatsApp`
      : email
        ? `email ${email}`
        : 'get in touch'
  return { name, city, contact }
}

function detectCues(requirement: string): CueRule[] {
  if (!requirement) return []
  const out: CueRule[] = []
  for (const rule of CUE_RULES) {
    if (rule.pattern.test(requirement)) out.push(rule)
    if (out.length >= 4) break
  }
  return out
}

/** Pulls an offer/discount clause like "Diwali 20% off" out of the brief. */
function extractOfferClause(requirement: string): string {
  if (!requirement) return ''
  const clauses = requirement
    .split(/[.;\n]+|,\s*/)
    .map((part) => clean(part, 160))
    .filter(Boolean)
  const instruction = /\b(website|site|template|page|section|content|show|dikhana|dikha|add|include|chahiye|chahie|want|need|should|look|design|colou?r|bana|banana|highlight|focus|mention|emphasi[sz]e|keep|tone|must)\b/i
  const offer = /\b(\d+\s*%|percent|off\b|discount|offer|sale|deal|cashback|free\b|coupon|combo)\b/i
  for (const clause of clauses) {
    if (instruction.test(clause)) continue
    if (offer.test(clause)) {
      return clause.replace(/^(and|with|plus|also|aur)\s+/i, '').slice(0, 120)
    }
  }
  return ''
}

const GENERIC_TOPIC_WORDS = new Set([
  'firm', 'shop', 'store', 'clinic', 'company', 'business', 'services', 'service', 'centre', 'center',
  'india', 'indian', 'local', 'near', 'area', 'customers', 'customer', 'online', 'contact', 'details'
])

function requirementTopics(requirement: string): string[] {
  if (!requirement) return []
  const acronyms = requirement.match(/\b[A-Z]{2,5}\b/g) || []
  const words = requirement.toLowerCase().match(/[a-z]{3,}/g) || []
  return Array.from(
    new Set([
      ...acronyms,
      ...words.filter((word) => !STOP_WORDS.has(word) && !GENERIC_TOPIC_WORDS.has(word))
    ])
  ).slice(0, 4)
}

function mergePoints(
  base: SiteStudioPoint[] | undefined,
  cuePoints: SiteStudioPoint[]
): SiteStudioPoint[] {
  const out: SiteStudioPoint[] = []
  const seen = new Set<string>()
  for (const point of [...cuePoints, ...(base || [])]) {
    const title = clean(point.title, 60)
    const note = clean(point.note, 220)
    const key = title.toLowerCase()
    if (!title || !note || seen.has(key)) continue
    seen.add(key)
    out.push({ title, note })
    if (out.length >= 4) break
  }
  return out
}

function mergeFaqs(base: SiteStudioFaq[] | undefined, cueFaqs: SiteStudioFaq[]): SiteStudioFaq[] {
  const out: SiteStudioFaq[] = []
  const seen = new Set<string>()
  for (const item of [...cueFaqs, ...(base || [])]) {
    const q = clean(item.q, 120)
    const a = clean(item.a, 280)
    const key = q.toLowerCase()
    if (!q || !a || seen.has(key)) continue
    seen.add(key)
    out.push({ q, a })
    if (out.length >= 5) break
  }
  return out
}

function withRequirementAbout(
  baseText: string,
  extra: string,
  limit = 1400
): string {
  const merged = [clean(baseText, limit), clean(extra, 360)].filter(Boolean).join(' ')
  return clean(merged, limit)
}

function optionFromBase(
  id: RequirementOptionId,
  label: string,
  focus: string,
  base: AutoContent,
  input: RequirementContentInput,
  cues: CueRule[],
  offerClause: string,
  topics: string[],
  detectedType: string
): RequirementContentOption {
  const ctx = cueContext(input)
  const city = ctx.city
  const name = clean(input.name, 120) || 'your business'
  const cueLabels = cues.map((cue) => cue.label)
  const cuePhrase = cueLabels.slice(0, 3).join(', ')
  const topicPhrase = topics.slice(0, 3).join(', ')
  const baseCopy: SiteCopy = { ...base.copy }
  const heroTitle = baseCopy.heroTitle || name
  const baseTagline = clean(baseCopy.heroTagline, 220)
  const baseAbout = clean(baseCopy.aboutText, 1100)
  const place = city ? ` in ${city}` : ''

  const cuePoints = cues.map((cue) => ({
    title: cue.highlightTitle,
    note: clean(cue.highlightNote(ctx), 220)
  }))
  const cueFaqs = cues.map((cue) => ({
    q: cue.faqQuestion,
    a: clean(cue.faqAnswer(ctx), 280)
  }))

  let heroTagline = baseTagline
  let aboutTitle = baseCopy.aboutTitle || `About ${name}`
  let aboutExtra = ''
  let ctaLabel = base.ctaLabel
  let cta2Label = base.cta2Label
  let announcement = clean(base.studio?.announcement, 140)

  if (id === 'trust') {
    const lead = cuePhrase || topicPhrase
    if (lead) {
      heroTagline = `${lead}${place} — ${baseTagline}`.slice(0, 240)
      aboutExtra = `Customers come to ${name} for ${lead.toLowerCase()}.`
    } else {
      heroTagline = `${baseTagline}`.slice(0, 240)
      aboutExtra = `Customers come to ${name} for dependable service${place}.`
    }
    aboutTitle = baseCopy.aboutTitle || `Your trusted ${clean(input.category, 50) || 'local'} team`
    announcement = offerClause || cuePhrase
      ? `${offerClause || cuePhrase}${city ? ` · ${city}` : ''}`.slice(0, 140)
      : announcement
  } else if (id === 'action') {
    const lead = offerClause || cuePhrase || topicPhrase
    if (lead) {
      heroTagline = `${capitalize(lead)}${place ? ` ${place}` : ''}. ${baseTagline}`.slice(0, 240)
      aboutExtra = cuePhrase
        ? `Ask about ${cuePhrase.toLowerCase()} when you get in touch.`
        : `Get in touch today for a quick response${place}.`
    } else {
      heroTagline = `${baseTagline}`.slice(0, 240)
      aboutExtra = `Get in touch today for a quick response${place}.`
    }
    aboutTitle = `Why choose ${name}`.slice(0, 90)
    if (cues.some((cue) => cue.id === 'booking')) ctaLabel = 'Book now'
    else if (cues.some((cue) => cue.id === 'delivery' || cue.id === 'online' || cue.id === 'wholesale')) {
      ctaLabel = clean(input.whatsapp, 30) ? 'Order on WhatsApp' : 'Order now'
    } else if (cues.some((cue) => cue.id === 'offers')) ctaLabel = "Get today's offer"
    else ctaLabel = base.ctaLabel || 'Get in touch'
    cta2Label = cuePhrase ? 'See what we offer' : (base.cta2Label || 'View catalogue')
    announcement = offerClause || cuePhrase
      ? `${offerClause || cuePhrase}${city ? ` · ${city}` : ''}`.slice(0, 140)
      : announcement || `Get in touch today${place}.`.slice(0, 140)
  } else {
    const lead = cuePhrase || topicPhrase
    if (lead) {
      heroTagline = `${baseTagline} ${lead}${place}.`.slice(0, 240)
      aboutExtra = `Every detail is handled with care, from ${lead.toLowerCase()} to the final finish.`
    } else {
      heroTagline = `${baseTagline}`.slice(0, 240)
      aboutExtra = `Every detail is handled with care, from first enquiry to final delivery${place}.`
    }
    aboutTitle = baseCopy.aboutTitle || `Crafted for ${city || 'you'}`
    announcement = offerClause || cuePhrase
      ? `${offerClause || cuePhrase}${city ? ` · ${city}` : ''}`.slice(0, 140)
      : announcement
  }

  const copy: SiteCopy = {
    ...baseCopy,
    heroTitle,
    heroTagline: clean(heroTagline, 240),
    aboutTitle: clean(aboutTitle, 90),
    aboutText: withRequirementAbout(baseAbout, aboutExtra),
    footerNote: baseCopy.footerNote,
    navHome: baseCopy.navHome || 'Home',
    navAbout: baseCopy.navAbout || 'About',
    navOfferings: baseCopy.navOfferings || 'Products',
    navVisit: baseCopy.navVisit || 'Contact'
  }

  const baseHighlights = base.studio?.highlights || []
  const highlights = mergePoints(baseHighlights, cuePoints)
  const process = base.studio?.process
  const faq = mergeFaqs(base.studio?.faq, cueFaqs)

  const studio: SiteStudio = {
    ...(announcement ? { announcement: clean(announcement, 140) } : {}),
    ...(highlights.length >= 2 ? { highlights } : {}),
    ...(process && process.length >= 2 ? { process } : {}),
    ...(faq.length >= 2 ? { faq } : {})
  }

  return {
    id,
    label,
    focus,
    cues: cueLabels,
    ...(detectedType ? { detectedType } : {}),
    copy,
    ctaLabel: clean(ctaLabel, 40),
    ctaUrl: base.ctaUrl,
    cta2Label: clean(cta2Label, 40),
    cta2Url: base.cta2Url || '#offerings',
    links: base.links.map((link) => ({ ...link })),
    studio
  }
}

/**
 * Builds three complete content options from the provider's requirement.
 * The first option is ordered by the brief's strongest cue: offers/orders/
 * bookings put "Offer & Action" first, premium words put "Premium & Detail"
 * first, and everything else leads with "Trust & Local".
 */
export function generateRequirementContent(
  input: RequirementContentInput,
  options: AutoContentOptions = {},
  baseContent?: AutoContent
): RequirementContentOption[] {
  const requirement = clean(input.requirement, 600)
  // Recognise the trade from the requirement itself. The wizard starts on
  // "Grocery & Essentials", so without this every brief would inherit grocery
  // copy, products and tone regardless of the business the provider described.
  const requirementMatch = detectRequirementArchetype(requirement)
  // Some trades (old age homes, astrologers, marble dealers) are recognised
  // more precisely by the curated business database than by the broad
  // archetype vocabulary. Use that resolution instead of inheriting the
  // wizard's default Grocery category.
  const resolved = !requirementMatch && requirement
    ? resolveBusinessType({
        name: input.name,
        requirement,
        category: input.category,
        subcategory: input.subcategory,
        tags: input.tags,
        description: input.description
      })
    : null
  const resolvedCategory = resolved?.record || resolved?.source === 'record' || resolved?.source === 'requirement'
    ? resolved?.category || null
    : null
  let effectiveInput: RequirementContentInput = input
  let effectiveOptions: AutoContentOptions = options
  let detectedType = requirementMatch?.label || ''
  if (requirementMatch || resolvedCategory) {
    const category = requirementMatch?.category || resolvedCategory || input.category
    const subcategory = resolved?.subcategory || input.subcategory
    const direction = directBusinessWebsite({
      name: input.name,
      category,
      subcategory,
      tags: input.tags,
      description: input.description,
      requirement,
      city: input.city,
      state: input.state
    })
    effectiveInput = { ...input, category, subcategory }
    effectiveOptions = {
      ...options,
      ...direction.content,
      kindLabel: resolved?.label || requirementMatch?.label || direction.label
    }
    // When the curated record is more specific than the broad archetype
    // (old age home, astrologer), write its tagline from the record's actual
    // offerings instead of the generic archetype line.
    if (resolved?.record && !requirementMatch && resolved.record.offerings.length > 0) {
      const recordOfferings = resolved.record.offerings.slice(0, 3).join(', ')
      effectiveOptions = {
        ...effectiveOptions,
        rule: {
          ...(effectiveOptions.rule || {}),
          tagline: `${resolved.record.label}: ${recordOfferings}.`
        }
      }
    }
    detectedType = resolved?.label || requirementMatch?.label || direction.label
  }
  if (!detectedType) detectedType = clean(effectiveOptions.kindLabel, 80)
  const matchedTrade = Boolean(requirementMatch || resolvedCategory)
  const base = matchedTrade
    ? autoSiteContent(effectiveInput, effectiveOptions)
    : (baseContent || autoSiteContent(effectiveInput, effectiveOptions))
  const cues = detectCues(requirement)
  const offerClause = extractOfferClause(requirement)
  const topics = requirementTopics(requirement)

  const trust = optionFromBase(
    'trust',
    'Trust & Local',
    'Warm, local and confidence-building copy.',
    base,
    effectiveInput,
    cues,
    offerClause,
    topics,
    detectedType
  )
  const action = optionFromBase(
    'action',
    'Offer & Action',
    'Direct, conversion-focused copy with stronger buttons.',
    base,
    effectiveInput,
    cues,
    offerClause,
    topics,
    detectedType
  )
  const premium = optionFromBase(
    'premium',
    'Premium & Detail',
    'Polished, descriptive copy for a premium brand feel.',
    base,
    effectiveInput,
    cues,
    offerClause,
    topics,
    detectedType
  )

  const premiumLead = cues.some((cue) => cue.id === 'premium') ||
    /\b(premium|luxury|elegant|exclusive|high[\s-]?end|royal)\b/i.test(requirement)
  const actionLead = !!offerClause ||
    cues.some((cue) => ['delivery', 'wholesale', 'offers', 'booking', 'online', 'fast'].includes(cue.id))

  if (premiumLead && !actionLead) return [premium, trust, action]
  if (actionLead) return [action, trust, premium]
  return [trust, action, premium]
}

/** Normalises a chosen option back into the shape the wizard already stores. */
export function requirementOptionToAutoContent(option: RequirementContentOption): AutoContent {
  return {
    copy: option.copy,
    ctaLabel: option.ctaLabel,
    ctaUrl: option.ctaUrl,
    cta2Label: option.cta2Label,
    cta2Url: option.cta2Url,
    links: option.links,
    studio: option.studio
  }
}
