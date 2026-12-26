// Rule-based suggestions for the "auto-create website" chooser.
// No AI call: every option is derived from the business name, the chosen
// category and the location, so it works offline and is fully deterministic.

import { categoryInfo, MARKETPLACE_CATEGORIES } from './marketplace-taxonomy'
import {
  CURATED_BUSINESS_TYPES,
  defaultRecordForCategory,
  normalizeBusinessText,
  recordsForCategory,
  resolveBusinessType,
  type BusinessTypeRecord
} from './business-database'

export interface BusinessDetailSuggestions {
  /** Categories worth offering, best match first. */
  categories: string[]
  /** Subcategories for the currently selected category. */
  subcategories: string[]
  /** Keywords/tags for the currently selected category. */
  tags: string[]
  /** Three ready-to-use descriptions. */
  descriptions: string[]
  /** Recognised business type from the big offline business database. */
  detectedType?: string
  /** Design Director archetype recognised for the listing. */
  archetypeId?: string
}

export interface SuggestionInput {
  name: string
  category: string
  subcategory?: string
  city?: string
  state?: string
  /** Free-form AI requirement / brief typed by the provider. */
  requirement?: string
  /** True once the provider picked a category by hand, so it is not overridden. */
  categoryLocked?: boolean
}

// Name keywords → category. Matching is whole-word (with a plural tolerance) so
// "Coastal Catch Seafood Kitchen" reads as a restaurant while letters hidden
// inside words ("party", "smart") never trigger a category.
const CATEGORY_HINTS: Array<{ category: string; keywords: string[] }> = [
  {
    category: 'Grocery & Essentials',
    keywords: ['kirana', 'grocery', 'groceries', 'supermarket', 'super mart', 'mart', 'provision', 'general store', 'daily needs', 'daily need', 'vegetable', 'vegetables', 'fruit', 'fruits', 'dairy', 'staple', 'staples']
  },
  {
    category: 'Restaurants',
    keywords: ['restaurant', 'restro', 'dhaba', 'biryani', 'pizza', 'burger', 'dining', 'dine', 'eatery', 'food court', 'kitchen', 'cuisine', 'thali']
  },
  {
    category: 'Home Services',
    keywords: ['home service', 'home services', 'plumber', 'plumbing', 'electrician', 'electrical', 'cleaning', 'pest control', 'appliance repair', 'carpenter', 'carpentry', 'painter', 'painting service', 'handyman']
  },
  {
    category: 'Textiles & Apparel',
    keywords: ['saree', 'sari', 'garment', 'boutique', 'fashion', 'textile', 'tailor', 'clothing', 'apparel', 'lehenga', 'kurta', 'dress', 'fabric']
  },
  {
    category: 'Food & Sweets',
    keywords: ['sweet', 'sweets', 'mithai', 'halwai', 'bakery', 'bake', 'cake', 'dessert', 'namkeen', 'confection']
  },
  {
    category: 'Food & Beverages',
    keywords: ['cafe', 'coffee', 'tea', 'juice', 'beverage', 'snack', 'fast food', 'cloud kitchen']
  },
  {
    category: 'Automobile',
    keywords: ['car', 'bike', 'motor', 'automobile', 'vehicle', 'garage', 'tyre', 'tire', 'showroom', 'scooter']
  },
  {
    category: 'Electronics',
    keywords: ['electronic', 'electronics', 'mobile', 'smartphone', 'laptop', 'computer', 'tv', 'television', 'appliance', 'gadget', 'inverter']
  },
  {
    category: 'Beauty & Personal Care',
    keywords: ['salon', 'beauty', 'parlour', 'parlor', 'makeup', 'hair', 'nail', 'skin', 'facial', 'bridal']
  },
  {
    category: 'Health & Wellness',
    keywords: ['wellness', 'yoga', 'gym', 'fitness', 'ayurveda', 'massage', 'spa', 'nutrition', 'physio', 'meditation']
  },
  {
    category: 'Handicrafts & Art',
    keywords: ['handicraft', 'craft', 'art', 'painting', 'pottery', 'handmade', 'decor', 'sculpture', 'artisan']
  },
  {
    category: 'Real Estate',
    keywords: ['real estate', 'property', 'builder', 'flat', 'apartment', 'plot', 'rent', 'estate', 'realtor']
  },
  {
    category: 'Doctors',
    keywords: ['clinic', 'doctor', 'hospital', 'dental', 'dentist', 'medical', 'diagnostic', 'physician', 'pediatric', 'ortho']
  },
  {
    category: 'Wedding Planning',
    keywords: ['wedding', 'shaadi', 'marriage', 'event', 'decorator', 'caterer', 'planner', 'invitation']
  },
  {
    category: 'Education',
    keywords: ['school', 'academy', 'coaching', 'tuition', 'institute', 'college', 'learning', 'classes', 'tutorial']
  },
  {
    category: 'Travel Booking',
    keywords: ['travel', 'tour', 'holiday', 'trip', 'visa', 'ticket', 'flight', 'hotel booking', 'honeymoon']
  },
  {
    category: 'B2B Suppliers',
    keywords: ['wholesale', 'supplier', 'distributor', 'manufacturer', 'factory', 'packaging', 'industrial', 'bulk', 'trading']
  },
  {
    category: 'Repair Services',
    keywords: ['repair', 'service center', 'service centre', 'mobile repair', 'laptop repair', 'water purifier', 'technician']
  }
]

/** Pads the name into a " word word " string so keyword hits stay whole-word. */
function wordsOf(value: string): string {
  return ` ${String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `
}

function hasKeyword(text: string, keyword: string): boolean {
  if (!keyword) return false
  if (text.includes(` ${keyword} `)) return true
  if (keyword.endsWith('y') && text.includes(` ${keyword.slice(0, -1)}ies `)) return true
  return text.includes(` ${keyword}s `) || text.includes(` ${keyword}es `)
}

const RELATED_CATEGORIES: Record<string, string[]> = {
  'Grocery & Essentials': ['Food & Sweets', 'B2B Suppliers', 'Food & Beverages'],
  Restaurants: ['Food & Beverages', 'Food & Sweets', 'Wedding Planning'],
  'Home Services': ['Repair Services', 'Real Estate', 'B2B Suppliers'],
  'Textiles & Apparel': ['Handicrafts & Art', 'Wedding Planning', 'B2B Suppliers'],
  'Food & Sweets': ['Restaurants', 'Food & Beverages', 'Wedding Planning'],
  'Food & Beverages': ['Restaurants', 'Food & Sweets', 'Travel Booking'],
  Automobile: ['Repair Services', 'Electronics', 'B2B Suppliers'],
  Electronics: ['Repair Services', 'B2B Suppliers', 'Home Services'],
  'Health & Wellness': ['Doctors', 'Beauty & Personal Care', 'Education'],
  'Handicrafts & Art': ['Textiles & Apparel', 'Wedding Planning', 'B2B Suppliers'],
  'Beauty & Personal Care': ['Health & Wellness', 'Wedding Planning', 'Textiles & Apparel'],
  'Real Estate': ['Home Services', 'B2B Suppliers', 'Doctors'],
  Doctors: ['Health & Wellness', 'Beauty & Personal Care', 'Education'],
  'Wedding Planning': ['Food & Sweets', 'Textiles & Apparel', 'Handicrafts & Art'],
  Education: ['Doctors', 'Travel Booking', 'B2B Suppliers'],
  'Travel Booking': ['Wedding Planning', 'Food & Beverages', 'Education'],
  'B2B Suppliers': ['Automobile', 'Electronics', 'Grocery & Essentials'],
  'Repair Services': ['Home Services', 'Electronics', 'Automobile'],
  Other: ['Home Services', 'Grocery & Essentials', 'B2B Suppliers']
}

const SUBCATEGORIES: Record<string, string[]> = {
  'Grocery & Essentials': ['Kirana Store', 'Supermarket', 'Fresh Produce', 'Packaged Staples', 'Dairy & Frozen', 'Wholesale Grocery'],
  Restaurants: ['North Indian', 'South Indian', 'Chinese', 'Mughlai', 'Multi-cuisine', 'Cafe & Bakery', 'Pure Veg', 'Family Restaurant'],
  'Home Services': ['AC Service', 'Plumbing', 'Electrical', 'Cleaning', 'Pest Control', 'Appliance Repair', 'Painting', 'Carpentry'],
  'Textiles & Apparel': ['Sarees', 'Boutique', "Men's Wear", "Women's Wear", 'Kids Wear', 'Tailoring', 'Fabric Store', 'Uniforms'],
  'Food & Sweets': ['Mithai Shop', 'Bakery', 'Cakes & Desserts', 'Namkeen', 'Gift Hampers', 'Event Orders'],
  'Food & Beverages': ['Cafe', 'Tea & Coffee', 'Juice Bar', 'Quick Service', 'Cloud Kitchen', 'Catering'],
  Automobile: ['Car Service', 'Bike Service', 'Spare Parts', 'Tyres', 'Detailing', 'Showroom', 'Insurance Help'],
  Electronics: ['Mobile Store', 'Laptop & Computer', 'Home Appliances', 'TV & Audio', 'Accessories', 'Repairs'],
  'Health & Wellness': ['Yoga Studio', 'Gym & Fitness', 'Ayurveda', 'Spa', 'Nutrition', 'Physiotherapy', 'Wellness Clinic'],
  'Handicrafts & Art': ['Pottery', 'Paintings', 'Home Decor', 'Handmade Gifts', 'Textile Craft', 'Custom Orders'],
  'Beauty & Personal Care': ['Salon', 'Spa', 'Makeup Studio', 'Hair Studio', 'Nail Studio', 'Skin Care', 'Bridal Makeup'],
  'Real Estate': ['Residential', 'Commercial', 'Rentals', 'Plots', 'Property Management', 'Legal Advisory'],
  Doctors: ['General Physician', 'Dental', 'Pediatrics', 'Orthopedic', 'Dermatology', 'Diagnostics', 'Home Visits'],
  'Wedding Planning': ['Full Planning', 'Decor', 'Catering', 'Photography', 'Venue Booking', 'Invitations'],
  Education: ['Coaching', 'Tuition', 'Test Prep', 'Spoken English', 'Coding', 'Music', 'Art Classes'],
  'Travel Booking': ['Domestic Packages', 'International Packages', 'Honeymoon', 'Visa Assistance', 'Flight Booking', 'Hotel Booking'],
  'B2B Suppliers': ['Wholesale Supply', 'Manufacturing', 'Distribution', 'Packaging', 'Raw Materials', 'Industrial Services'],
  'Repair Services': ['Mobile Repair', 'Laptop Repair', 'Appliance Repair', 'Electronics Repair', 'Water Purifier', 'On-site Service'],
  Other: ['Products', 'Services', 'Retail', 'Consulting', 'Home Business', 'Local Service']
}

const TAGS: Record<string, string[]> = {
  'Grocery & Essentials': ['grocery', 'daily essentials', 'fresh produce', 'home delivery', 'staples', 'wholesale', 'local store', 'best prices'],
  Restaurants: ['restaurant', 'dine-in', 'takeaway', 'home delivery', 'party orders', 'fresh food', 'multi-cuisine', 'family dining'],
  'Home Services': ['home service', 'repair', 'installation', 'maintenance', 'on-site service', 'same-day visit', 'trusted technicians', 'free estimate'],
  'Textiles & Apparel': ['saree', 'boutique', 'custom tailoring', 'wedding wear', 'handloom', 'fabric', 'fashion', 'made to order'],
  'Food & Sweets': ['mithai', 'sweets', 'bakery', 'cakes', 'namkeen', 'gift box', 'festive orders', 'freshly made'],
  'Food & Beverages': ['cafe', 'coffee', 'tea', 'juice', 'snacks', 'takeaway', 'catering', 'freshly prepared'],
  Automobile: ['car service', 'bike service', 'spare parts', 'tyres', 'detailing', 'workshop', 'showroom', 'insurance help'],
  Electronics: ['mobile', 'laptop', 'appliances', 'tv', 'accessories', 'installation', 'repairs', 'latest models'],
  'Health & Wellness': ['yoga', 'fitness', 'ayurveda', 'spa', 'massage', 'nutrition', 'wellness', 'appointment'],
  'Handicrafts & Art': ['handmade', 'handicraft', 'pottery', 'painting', 'home decor', 'artisan', 'gifts', 'custom order'],
  'Beauty & Personal Care': ['salon', 'spa', 'makeup', 'hair', 'skin care', 'nails', 'bridal', 'appointment'],
  'Real Estate': ['property', 'flats', 'plots', 'commercial space', 'rentals', 'site visit', 'legal support', 'local agent'],
  Doctors: ['clinic', 'consultation', 'appointment', 'diagnostics', 'family doctor', 'home visit', 'health checkup', 'specialist'],
  'Wedding Planning': ['wedding planning', 'decor', 'catering', 'photography', 'venue', 'invitations', 'event management', 'packages'],
  Education: ['coaching', 'tuition', 'test prep', 'spoken english', 'coding', 'music', 'art classes', 'admissions open'],
  'Travel Booking': ['travel packages', 'tour', 'holiday', 'visa', 'flight booking', 'hotel booking', 'honeymoon', 'custom itinerary'],
  'B2B Suppliers': ['wholesale', 'bulk supply', 'manufacturer', 'distributor', 'packaging', 'raw material', 'industrial', 'trade enquiry'],
  'Repair Services': ['repair', 'mobile repair', 'laptop repair', 'appliance repair', 'onsite service', 'warranty', 'quick service', 'diagnostics'],
  Other: ['local business', 'quality service', 'trusted', 'experienced team', 'fair pricing', 'customer support', 'made in india', 'home delivery']
}

const OFFERINGS: Record<string, string> = {
  'Grocery & Essentials': 'fresh groceries, daily essentials and household staples',
  Restaurants: 'freshly prepared dishes for dine-in, takeaway and party orders',
  'Home Services': 'home repair, installation and maintenance services',
  'Textiles & Apparel': 'sarees, garments, fabrics and custom tailoring',
  'Food & Sweets': 'fresh sweets, namkeen, cakes and festive gift boxes',
  'Food & Beverages': 'tea, coffee, juices, snacks and quick bites',
  Automobile: 'vehicle servicing, repairs, spare parts and accessories',
  Electronics: 'mobiles, computers, home appliances and accessories',
  'Health & Wellness': 'wellness programmes, therapies and fitness services',
  'Handicrafts & Art': 'handmade crafts, art pieces and custom decor',
  'Beauty & Personal Care': 'salon, spa, hair and makeup services',
  'Real Estate': 'residential and commercial property solutions',
  Doctors: 'consultations, health checkups and treatment services',
  'Wedding Planning': 'wedding planning, decor, catering and photography',
  Education: 'coaching, tuition and skill-development programmes',
  'Travel Booking': 'domestic and international travel packages',
  'B2B Suppliers': 'wholesale supply, manufacturing and bulk sourcing',
  'Repair Services': 'repair and maintenance services for everyday devices',
  Other: 'quality products and services'
}

const DEFAULT_TAGS = TAGS.Other
const DEFAULT_OFFERINGS = OFFERINGS.Other

// Normalised category lookup so "furniture & supplies", "Furniture and Supplies"
// and other loose spellings all map back to the canonical taxonomy name.
const CATEGORY_NAME_MAP = new Map<string, string>(
  MARKETPLACE_CATEGORIES.map((category) => [normalizeBusinessText(category.name), category.name] as const)
)
CATEGORY_NAME_MAP.set('others', 'Other')
CATEGORY_NAME_MAP.set('other', categoryInfo('Other')?.name || 'Other')

function canonicalCategory(value: string | null | undefined): string | null {
  const info = categoryInfo(String(value || ''))
  if (info) return info.name
  const norm = normalizeBusinessText(value)
  if (!norm) return null
  return CATEGORY_NAME_MAP.get(norm) || null
}

function unique(values: Array<string | null | undefined>): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const value of values) {
    const text = String(value || '').trim()
    if (!text) continue
    const key = text.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(text)
  }
  return out
}

function relevanceTokens(query: string): string[] {
  const norm = normalizeBusinessText(query)
  if (!norm) return []
  return Array.from(new Set(
    norm
      .split(' ')
      .filter((token) => token.length >= 3 && !['the', 'and', 'for', 'with', 'shop', 'store', 'service', 'services', 'centre', 'center', 'company', 'business', 'india', 'indian', 'local'].includes(token))
  ))
}

function rankSubcategories(list: string[], tokens: string[]): string[] {
  if (tokens.length === 0) return list
  return list
    .map((item, index) => {
      const norm = normalizeBusinessText(item)
      const score = tokens.reduce((sum, token) => sum + (norm.includes(token) ? token.length : 0), 0)
      return { item, index, score }
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((row) => row.item)
}

function bestRecordForCategory(category: string, query: string): BusinessTypeRecord | null {
  const records = recordsForCategory(category)
  if (records.length === 0) return null
  const tokens = relevanceTokens(query)
  if (tokens.length === 0) return records[0]
  let best: { record: BusinessTypeRecord; score: number } | null = null
  for (const record of records) {
    const haystack = normalizeBusinessText([
      record.label,
      record.subcategory,
      ...record.keywords,
      ...record.tags,
      ...record.offerings
    ].join(' '))
    const score = tokens.reduce((sum, token) => sum + (haystack.includes(token) ? token.length : 0), 0)
    if (score > 0 && (!best || score > best.score)) best = { record, score }
  }
  return best?.record || null
}

function joinOfferings(list: string[]): string {
  const items = list.map((item) => String(item || '').trim()).filter(Boolean)
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/**
 * Best category match for a business name, or null when nothing matches.
 * Uses the big offline business database (curated types + archetypes +
 * taxonomy), then falls back to the original 18 category keyword hints.
 */
export function detectCategoryFromName(name: string): string | null {
  const text = wordsOf(name)
  if (!text.trim()) return null
  const resolved = resolveBusinessType({ name })
  if (resolved) {
    const category = canonicalCategory(resolved.category)
    if (category) return category
  }
  let best: { category: string; score: number } | null = null
  for (const hint of CATEGORY_HINTS) {
    const score = hint.keywords.reduce((total, keyword) => total + (hasKeyword(text, keyword) ? 1 : 0), 0)
    if (score > 0 && (!best || score > best.score)) best = { category: hint.category, score }
  }
  return best ? best.category : null
}

export function suggestBusinessDetails(input: SuggestionInput): BusinessDetailSuggestions {
  const currentCategory = canonicalCategory(input.category) || 'Other'
  const detected = detectCategoryFromName(input.name)
  const requirement = String(input.requirement || '').trim()
  // Requirement/name resolution comes from the big offline business database:
  // 111 curated Indian business types, 38 archetypes and the 86-category /
  // 2,400+ subcategory marketplace taxonomy. Explicit category choices win.
  const resolved = (requirement || input.name.trim())
    ? resolveBusinessType({
        name: input.name,
        requirement,
        category: currentCategory
      })
    : null
  const resolvedCategory = canonicalCategory(resolved?.category)
  const locked = Boolean(input.categoryLocked && categoryInfo(input.category))
  const targetCategory = locked
    ? currentCategory
    : (resolvedCategory || detected || currentCategory)
  const resolvedMatchesTarget = Boolean(resolvedCategory && resolvedCategory === targetCategory)
  const query = [input.name, requirement, input.subcategory].filter(Boolean).join(' ')

  const directorySubcategories = categoryInfo(targetCategory)?.subcategories || []
  const hasLegacySuggestions = Boolean(SUBCATEGORIES[targetCategory])
  const matchedRecord =
    (resolvedMatchesTarget ? resolved?.record || null : null) ||
    bestRecordForCategory(targetCategory, query)
  const fallbackRecord = !matchedRecord && !hasLegacySuggestions
    ? defaultRecordForCategory(targetCategory)
    : null
  const record = matchedRecord || fallbackRecord

  const related = RELATED_CATEGORIES[targetCategory] || []
  const categories = unique([
    targetCategory,
    resolvedCategory && resolvedCategory !== targetCategory ? resolvedCategory : null,
    detected && detected !== targetCategory ? detected : null,
    ...related
  ]).slice(0, 5)

  const tokens = relevanceTokens(query)
  const subcategories = unique([
    resolvedMatchesTarget && !locked ? resolved?.subcategory : null,
    record?.subcategory,
    ...(SUBCATEGORIES[targetCategory] || []),
    ...rankSubcategories(directorySubcategories, tokens)
  ]).slice(0, 12)

  const displayCategory = targetCategory === 'Others' || targetCategory === 'Other' ? 'local' : targetCategory.toLowerCase()
  const directoryWords = displayCategory
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3 && !['and', 'the', 'for', 'with'].includes(word))
  const directoryTags = directorySubcategories.length > 0
    ? unique([
        displayCategory === 'local' ? 'local business' : displayCategory,
        ...directoryWords,
        'local business',
        'trusted service',
        'quality products'
      ]).slice(0, 8)
    : []
  const tags = unique(
    record
      ? record.tags
      : TAGS[targetCategory] || (directoryTags.length > 0 ? directoryTags : DEFAULT_TAGS)
  ).slice(0, 10)

  const offerings = record?.offerings?.length
    ? joinOfferings(record.offerings)
    : OFFERINGS[targetCategory] ||
      (!hasLegacySuggestions && directorySubcategories.length > 0 && targetCategory !== 'Others'
        ? `${targetCategory.toLowerCase()} products and services`
        : DEFAULT_OFFERINGS)

  const city = String(input.city || '').trim()
  const place = city ? ` in ${city}` : ''
  const name = String(input.name || '').trim() || 'Your business'
  const rawLabel = record?.label
    ? record.label.replace(/&/g, 'and')
    : (resolvedMatchesTarget && resolved?.label ? resolved.label.replace(/&/g, 'and') : displayCategory)
  const businessLabel = rawLabel.charAt(0).toLowerCase() + rawLabel.slice(1)
  const article = /^[aeiou]/i.test(businessLabel) ? 'an' : 'a'
  const descriptions = [
    `${name} is ${article} ${businessLabel}${place}. We offer ${offerings} with quality you can trust, friendly service and fair prices. Visit us or call to know more.`,
    `Looking for ${offerings}${place}? ${name} brings you a carefully chosen range, honest pricing and quick service. Get in touch for orders, availability and enquiries.`,
    `${name} serves customers${place} with ${offerings}. From everyday needs to special requests, we focus on quality, value and a service you can rely on.`
  ]

  const detectedType = record?.label || (resolvedMatchesTarget ? resolved?.label : '') || resolved?.label || undefined

  return {
    categories,
    subcategories,
    tags,
    descriptions,
    ...(detectedType ? { detectedType } : {}),
    ...(resolved ? { archetypeId: resolved.archetypeId } : {})
  }
}

/** Searchable curated business types, re-exported for autocomplete UIs/tests. */
export { CURATED_BUSINESS_TYPES }
