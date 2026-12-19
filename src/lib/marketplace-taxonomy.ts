// Unified category taxonomy for the marketplace.
//
// Sources (snapshot 2026-12-20):
//   - QuickFind's original listing categories (kept first for compatibility)
//   - Justdial "Popular Categories" (14 groups -> 646 categories)
//   - IndiaMART Products & Services Directory (56 industry sectors -> featured
//     category groups + subcategory links)
//
// Existing category names stay untouched so old listings, filtered links and
// generated websites keep working. When a source shares a name with an original
// category (Home Services, Education, Food & Beverages), its subcategories are
// merged into that category instead of creating a duplicate option.

import taxonomyData from './marketplace-taxonomy.json'

export type CategorySource = 'quickfind' | 'justdial' | 'indiamart'

export interface MarketplaceCategory {
  name: string
  /** Primary group used when the complete list is rendered. */
  group: CategorySource
  /** Every directory that contributed this category. */
  sources: CategorySource[]
  subcategories: string[]
}

export interface TaxonomyGroup {
  id: CategorySource
  label: string
  source: CategorySource
}

interface TaxonomyFile {
  generatedFrom: string
  snapshot: string
  groups: TaxonomyGroup[]
  categories: MarketplaceCategory[]
}

const taxonomy = taxonomyData as unknown as TaxonomyFile

export const CATEGORY_SOURCE_LABELS: Record<CategorySource, string> = {
  quickfind: 'QuickFind',
  justdial: 'Justdial',
  indiamart: 'IndiaMART'
}

export const TAXONOMY_GROUPS: TaxonomyGroup[] = taxonomy.groups

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = taxonomy.categories

export const MARKETPLACE_CATEGORY_NAMES: string[] = MARKETPLACE_CATEGORIES.map((category) => category.name)

/** Original QuickFind categories (includes the three merged with directories). */
export const QUICKFIND_CATEGORY_NAMES: string[] = MARKETPLACE_CATEGORIES.filter(
  (category) => category.group === 'quickfind'
).map((category) => category.name)

const BY_NAME = new Map(
  MARKETPLACE_CATEGORIES.map((category) => [category.name.trim().toLowerCase(), category] as const)
)

export function categoryInfo(name: string | null | undefined): MarketplaceCategory | undefined {
  const key = String(name || '').trim().toLowerCase()
  if (!key) return undefined
  return BY_NAME.get(key)
}

export function isMarketplaceCategory(name: string | null | undefined): boolean {
  return !!categoryInfo(name)
}

/** All known subcategories for a category name (empty when not in taxonomy). */
export function subcategoriesFor(name: string | null | undefined): string[] {
  return categoryInfo(name)?.subcategories || []
}

export function categoriesForSource(source: CategorySource): MarketplaceCategory[] {
  return MARKETPLACE_CATEGORIES.filter((category) => category.sources.includes(source))
}

// Legacy QuickFind emoji cues stay exact; new directory categories get a
// sensible icon from their name with a directory-source fallback.
const QUICKFIND_EMOJI: Record<string, string> = {
  'Grocery & Essentials': '🛒',
  Restaurants: '🍽️',
  'Home Services': '🔧',
  'Textiles & Apparel': '🧵',
  'Food & Sweets': '🍯',
  'Food & Beverages': '☕',
  Automobile: '🚗',
  Electronics: '📱',
  'Health & Wellness': '🌿',
  'Handicrafts & Art': '🎨',
  'Beauty & Personal Care': '💇',
  'Real Estate': '🏠',
  Doctors: '⚕️',
  'Wedding Planning': '💍',
  Education: '🎓',
  'Travel Booking': '✈️',
  'B2B Suppliers': '🏭',
  'Repair Services': '🛠️',
  Other: '🏪'
}

const KEYWORD_EMOJI: Array<[RegExp, string]> = [
  [/\b(utensil|cookware|dinnerware|tableware|kitchenware)(?:s|es)?\b/i, '🍳'],
  [/\b(gem|jewel|jewelry|jewellery|diamond)(?:s|es)?\b/i, '💎'],
  [/\b(astrolog\w*|horoscope|vastu|numerolog\w*)\b/i, '🔮'],
  [/\b(transport\w*|logistic|shipping|courier|freight|warehouse|packers|movers|rail)(?:s|es)?\b/i, '🚚'],
  [/\b(accommodation|hotel|resort|travel|tourism|tour|holiday|airline|aviation)(?:s|es)?\b/i, '✈️'],
  [/\b(beauty|salon|spa|cosmetic|makeup|fitness|gym|yoga)(?:s|es)?\b/i, '💇'],
  [/\b(toy|game|sport)(?:s|es)?\b/i, '🎮'],
  [/\b(automobile|automotive|car|bike|bicycle|vehicle|tyre|spare\s*part)s?\b/i, '🚗'],
  [/\b(wedding|event|marriage|party)(?:s|es)?\b/i, '💍'],
  [/\b(food|restaurant|catering|bakery|sweet|beverage|kitchen)(?:s|es)?\b/i, '🍽️'],
  [/\b(health|medical|hospital|doctor|clinic|diagnostic|pharma|pharmaceutical|drug|ayurved\w*|herbal)(?:s|es)?\b/i, '⚕️'],
  [/\b(construction|building|contractor|architect|interior|civil|real\s*estate)s?\b/i, '🏗️'],
  [/\b(electronic|electrical|telecom|computer|software|mobile|digital)(?:s|es)?\b/i, '📱'],
  [/\b(machine|machinery|industrial|engineering|metal|steel|chemical|tool|hardware|lab)s?\b/i, '🏭'],
  [/\b(agriculture|farming|seed|fertilizer|tractor|nursery|plant)(?:s|es)?\b/i, '🌾'],
  [/\b(furniture|furnishing|houseware|house\s*keep\w*|decor\w*|handicraft|craft|gift|flower|florist)s?\b/i, '🪑'],
  [/\b(apparel|garment|textile|fabric|fashion|clothing|leather|uniform)(?:s|es)?\b/i, '🧵'],
  [/\b(bag|belt|wallet|luggage|handbag)s?\b/i, '👜'],
  [/\b(book|stationery|education|training|school|college|coaching|institute)s?\b/i, '🎓'],
  [/\b(finance|financial|bank|banking|insurance|account|accounting|audit|tax)(?:s|es)?\b/i, '💼'],
  [/\b(business|legal|lawyer|advocate|consultant|consulting)(?:s|es)?\b/i, '⚖️'],
  [/\b(pet|veterinary|animal)s?\b/i, '🐾'],
  [/\b(security|safety|manpower|cctv|guard)(?:s|es)?\b/i, '🛡️'],
  [/\b(media|publish\w*|print\w*|advertis\w*|photograph\w*)\b/i, '🎬'],
  [/\b(religion\w*|pooja|temple|community|social|ngo)s?\b/i, '🕉️']
]

export function categoryEmoji(name: string | null | undefined): string {
  const key = String(name || '').trim()
  if (!key) return '🏪'
  if (QUICKFIND_EMOJI[key]) return QUICKFIND_EMOJI[key]
  for (const [pattern, emoji] of KEYWORD_EMOJI) {
    if (pattern.test(key)) return emoji
  }
  const info = categoryInfo(key)
  if (info?.sources.includes('justdial')) return '🔎'
  if (info?.sources.includes('indiamart')) return '🏭'
  return '🏪'
}

/** Search categories by name or by any subcategory name. */
export function searchMarketplaceTaxonomy(query: string): MarketplaceCategory[] {
  const term = String(query || '').trim().toLowerCase()
  if (!term) return MARKETPLACE_CATEGORIES
  return MARKETPLACE_CATEGORIES.filter(
    (category) =>
      category.name.toLowerCase().includes(term) ||
      category.subcategories.some((subcategory) => subcategory.toLowerCase().includes(term))
  )
}
