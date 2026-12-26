// Rule-based "AI Design Director" for the List Business wizard.
//
// It reads the details the provider already typed, recognises the trade from a
// wide Justdial / IndiaMART-style vocabulary, and then:
//   1. ranks the five premium design families for that trade,
//   2. picks the strongest one,
//   3. supplies theme, typography, copy labels, CTA wording and sample
//      products/services that match the trade.
//
// No network call and no random output: the same business always produces the
// same direction. When a trade is not recognised, the category profile is the
// fallback, so nothing regresses.

import type { DesignFamily } from './types'
import type { AutoContentOptions, CopyRule } from '../website-autocontent'
import { playbookFor, playbookKeywords, type PlaybookFaq, type PlaybookPoint } from './trade-playbooks'
import { categoryInfo } from '../marketplace-taxonomy'

export interface DirectorOffering {
  name: string
  price: string
  details: string
  emoji: string
}

export interface BusinessDirection {
  archetypeId: string
  label: string
  confidence: number
  reason: string
  family: DesignFamily
  /** All five families, best first. The wizard shows these as the 5 designs. */
  families: DesignFamily[]
  themeColor: string
  fontChoice: string
  layoutStyle: string
  content: AutoContentOptions
  offerings: DirectorOffering[]
  heroCategory: string
  /** Trade-specific blocks from the advanced playbook (tokens unfilled). */
  announcement: string
  highlights: PlaybookPoint[]
  process: PlaybookPoint[]
  faq: PlaybookFaq[]
}

export interface DirectorInput {
  name?: string | null
  category?: string | null
  subcategory?: string | null
  tags?: string | null
  description?: string | null
  /** Free-form requirement typed by the provider in the inbuilt AI writer. */
  requirement?: string | null
  city?: string | null
  state?: string | null
}

export interface Archetype {
  id: string
  label: string
  keywords: string[]
  category: string
  families: DesignFamily[]
  themeColor: string
  fontChoice: 'sans' | 'serif' | 'modern' | 'classic'
  layoutStyle: 'compact' | 'standard' | 'spacious'
  rule: CopyRule
  cta: { primary: string; secondary: string }
  offeringNoun: { singular: string; plural: string }
  serviceBusiness: boolean
  offerings: DirectorOffering[]
}

const FAMILIES = {
  trust: [
    'minimal-contemporary',
    'luxury-editorial',
    'modern-dark',
    'organic-lifestyle',
    'bold-creative'
  ],
  luxury: [
    'luxury-editorial',
    'minimal-contemporary',
    'organic-lifestyle',
    'modern-dark',
    'bold-creative'
  ],
  warm: [
    'organic-lifestyle',
    'luxury-editorial',
    'minimal-contemporary',
    'bold-creative',
    'modern-dark'
  ],
  bold: [
    'bold-creative',
    'modern-dark',
    'minimal-contemporary',
    'luxury-editorial',
    'organic-lifestyle'
  ],
  dark: [
    'modern-dark',
    'bold-creative',
    'minimal-contemporary',
    'luxury-editorial',
    'organic-lifestyle'
  ],
  clean: [
    'minimal-contemporary',
    'modern-dark',
    'luxury-editorial',
    'bold-creative',
    'organic-lifestyle'
  ]
} satisfies Record<string, DesignFamily[]>

function copyRule(partial: Partial<CopyRule> & Pick<CopyRule, 'tagline'>): CopyRule {
  return {
    navAbout: 'About',
    navOfferings: 'Products',
    navVisit: 'Visit us',
    offeringsTitle: 'Featured products',
    galleryTitle: 'Gallery',
    aboutTitle: 'About us',
    reviewsTitle: 'What customers say',
    visitTitle: 'Visit us',
    ...partial
  }
}

function offering(name: string, price: string, details: string, emoji = '◆'): DirectorOffering {
  return { name, price, details, emoji }
}

const ARCHETYPES: Archetype[] = [
  {
    id: 'grocery',
    label: 'Grocery & daily needs',
    keywords: ['kirana', 'grocery', 'groceries', 'supermarket', 'super mart', 'general store', 'provision', 'daily needs', 'vegetable', 'fruit', 'dairy', 'staples', 'ration', 'mini mart'],
    category: 'Grocery & Essentials',
    families: FAMILIES.clean,
    themeColor: '#0d9488',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Fresh groceries and daily essentials, ready when you need them.',
      navOfferings: 'Shop',
      offeringsTitle: 'Fresh picks & daily essentials',
      galleryTitle: 'Inside the store',
      aboutTitle: 'Your neighbourhood store',
      reviewsTitle: 'What shoppers say',
      visitTitle: 'Visit the store'
    }),
    cta: { primary: 'Call the store', secondary: 'Browse products' },
    offeringNoun: { singular: 'Item', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Premium Basmati Rice 5kg', '₹1,450', 'Aged long-grain rice, sorted and packed fresh.', '🌾'),
      offering('Organic Atta 10kg', '₹520', 'Whole-wheat chakki atta, no maida mix.', '🌾'),
      offering('Cold Pressed Mustard Oil 1L', '₹240', 'Kacchi ghani, single filter, strong aroma.', '🫙'),
      offering('Toor Dal Premium 1kg', '₹160', 'Unpolished, machine-cleaned daily stock.', '🫘')
    ]
  },
  {
    id: 'restaurant',
    label: 'Restaurant & dining',
    keywords: ['restaurant', 'restro', 'dhaba', 'biryani', 'pizza', 'burger', 'dining', 'dine', 'eatery', 'food court', 'cuisine', 'thali', 'multi cuisine', 'family restaurant', 'pure veg', 'curry', 'kebab', 'tandoor', 'tandoori', 'north indian', 'south indian', 'chinese', 'snack bar'],
    category: 'Restaurants',
    families: FAMILIES.luxury,
    themeColor: '#a77b45',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Freshly prepared dishes, warm service and a table worth coming back to.',
      navAbout: 'Our story',
      navOfferings: 'Menu',
      offeringsTitle: 'Popular dishes',
      galleryTitle: 'From our kitchen',
      aboutTitle: 'Our story',
      reviewsTitle: 'What guests say',
      visitTitle: 'Visit us'
    }),
    cta: { primary: 'Book a table', secondary: 'See the menu' },
    offeringNoun: { singular: 'Dish', plural: 'Dishes' },
    serviceBusiness: false,
    offerings: [
      offering('Hyderabadi Dum Biryani', '₹320', 'Slow-cooked with saffron, served with salan.', '🍛'),
      offering('Paneer Tikka Masala', '₹280', 'Hand-cut paneer char-grilled with onions.', '🍲'),
      offering('Butter Chicken', '₹380', 'Tandoori chicken in a silky tomato-makhani gravy.', '🍗'),
      offering('Garlic Naan', '₹60', 'Fresh from the tandoor, brushed with garlic butter.', '🫓')
    ]
  },
  {
    id: 'cafe-bakery',
    label: 'Cafe, bakery & beverages',
    keywords: ['cafe', 'coffee', 'tea shop', 'bakery', 'bake', 'cake', 'patisserie', 'dessert', 'juice', 'snack', 'fast food', 'cloud kitchen', 'beverage'],
    category: 'Food & Beverages',
    families: FAMILIES.warm,
    themeColor: '#b65f43',
    fontChoice: 'serif',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Freshly brewed, freshly baked and made for a slower pause.',
      navAbout: 'Our story',
      navOfferings: 'Menu',
      offeringsTitle: 'From the counter',
      galleryTitle: 'Inside the cafe',
      aboutTitle: 'Our story',
      reviewsTitle: 'What guests say',
      visitTitle: 'Visit us'
    }),
    cta: { primary: 'Order now', secondary: 'See the menu' },
    offeringNoun: { singular: 'Item', plural: 'Menu' },
    serviceBusiness: false,
    offerings: [
      offering('Signature Cappuccino', '₹140', 'Double shot, silky microfoam, house blend.', '☕'),
      offering('Chocolate Truffle Cake', '₹650', 'Rich ganache, baked fresh every morning.', '🎂'),
      offering('Butter Croissant', '₹120', 'Flaky layers, real butter, baked daily.', '🥐'),
      offering('Cold Brew 500ml', '₹180', 'Slow-steeped for 18 hours, smooth finish.', '🧋')
    ]
  },
  {
    id: 'sweets',
    label: 'Sweets, namkeen & gifting',
    keywords: ['mithai', 'sweet shop', 'sweets', 'halwai', 'namkeen', 'confection', 'gift hamper', 'dry fruit', 'ladoo', 'barfi'],
    category: 'Food & Sweets',
    families: FAMILIES.warm,
    themeColor: '#b45309',
    fontChoice: 'serif',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Freshly made sweets, namkeen and celebration boxes.',
      navOfferings: 'Sweets',
      offeringsTitle: 'Fresh from the kitchen',
      galleryTitle: 'A look at our sweets',
      aboutTitle: 'Made fresh, every day',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the shop'
    }),
    cta: { primary: 'Order by phone', secondary: 'See the range' },
    offeringNoun: { singular: 'Sweet', plural: 'Sweets and snacks' },
    serviceBusiness: false,
    offerings: [
      offering('Kaju Katli 500g', '₹640', 'Pure cashew fudge, real silver varak.', '🍬'),
      offering('Gulab Jamun 1kg', '₹380', 'Soft khoya balls soaked in cardamom syrup.', '🍮'),
      offering('Dry Fruit Gift Box', '₹1,200', 'Assorted mithai and nuts, festive packing.', '🎁'),
      offering('Motichoor Ladoo 500g', '₹280', 'Fine boondi, pure ghee and saffron.', '🟡')
    ]
  },
  {
    id: 'fashion',
    label: 'Fashion, textile & boutique',
    keywords: ['boutique', 'saree', 'sari', 'garment', 'fashion', 'textile', 'tailor', 'clothing', 'apparel', 'lehenga', 'kurta', 'fabric', 'uniform', 'shoe', 'footwear', 'accessory', 'designer'],
    category: 'Textiles & Apparel',
    families: FAMILIES.luxury,
    themeColor: '#a77b45',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Handpicked fabrics and made-to-order pieces for every occasion.',
      navAbout: 'Our story',
      navOfferings: 'Collections',
      offeringsTitle: 'Featured pieces',
      galleryTitle: 'The lookbook',
      aboutTitle: 'Our story',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the studio'
    }),
    cta: { primary: 'Enquire to order', secondary: 'View the lookbook' },
    offeringNoun: { singular: 'Piece', plural: 'Collections' },
    serviceBusiness: false,
    offerings: [
      offering('Pure Silk Banarasi Saree', '₹8,900 onwards', 'Handwoven with a real zari border.', '🥻'),
      offering('Hand Block Kurta Set', '₹1,850', 'Cotton mul with Sanganeri block print.', '👗'),
      offering('Designer Lehenga', '₹12,500 onwards', 'Bridal collection with matching blouse.', '👰'),
      offering('Custom Tailoring', '₹650 onwards', 'Perfect fit in five working days.', '🧵')
    ]
  },
  {
    id: 'jewellery',
    label: 'Jewellery & accessories',
    keywords: ['jewellery', 'jewelry', 'jeweller', 'gold', 'silver', 'diamond', 'ornament', 'watch', 'imitation jewellery', 'bridal jewellery'],
    category: 'Handicrafts & Art',
    families: FAMILIES.luxury,
    themeColor: '#c9a96e',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Timeless jewellery, carefully finished and made for the occasion.',
      navAbout: 'The house',
      navOfferings: 'Collections',
      offeringsTitle: 'Signature pieces',
      galleryTitle: 'The collection',
      aboutTitle: 'Our house',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the store'
    }),
    cta: { primary: 'Book a viewing', secondary: 'See collections' },
    offeringNoun: { singular: 'Piece', plural: 'Collections' },
    serviceBusiness: false,
    offerings: [
      offering('Gold Ring', '₹18,500 onwards', '22K hallmarked gold, classic daily wear.', '💍'),
      offering('Silver Anklet Pair', '₹3,200', 'Oxidised finish with traditional motifs.', '✨'),
      offering('Diamond Pendant', '₹24,000 onwards', 'Certified stone with a minimal setting.', '💎'),
      offering('Custom Bridal Set', 'On request', 'Designed with you, made to order.', '👑')
    ]
  },
  {
    id: 'beauty-salon',
    label: 'Beauty, salon & grooming',
    keywords: ['salon', 'beauty', 'parlour', 'parlor', 'makeup', 'hair', 'nail', 'skin', 'facial', 'bridal makeup', 'barber', 'spa salon', 'grooming'],
    category: 'Beauty & Personal Care',
    families: FAMILIES.luxury,
    themeColor: '#d96a7a',
    fontChoice: 'serif',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Expert beauty care, calm spaces and appointments that run on time.',
      navAbout: 'Our studio',
      navOfferings: 'Services',
      offeringsTitle: 'Services and collections',
      galleryTitle: 'Inside the studio',
      aboutTitle: 'Our studio',
      reviewsTitle: 'What clients say',
      visitTitle: 'Book an appointment'
    }),
    cta: { primary: 'Book appointment', secondary: 'See the menu' },
    offeringNoun: { singular: 'Service', plural: 'Services and products' },
    serviceBusiness: true,
    offerings: [
      offering('Bridal Makeup Package', '₹15,000 onwards', 'HD makeup, hair styling and draping.', '💄'),
      offering('Hair Spa & Smoothening', '₹2,400 onwards', 'Keratin treatment with scalp therapy.', '💇'),
      offering('Classic Facial', '₹999', 'Clean-up, massage, pack and de-tan.', '✨'),
      offering('Manicure & Pedicure', '₹749', 'Sanitised tools, cuticle care and polish.', '💅')
    ]
  },
  {
    id: 'spa-wellness',
    label: 'Spa, yoga & wellness',
    keywords: ['spa', 'massage', 'ayurveda', 'wellness', 'yoga', 'meditation', 'naturopathy', 'steam', 'aroma therapy', 'nutrition'],
    category: 'Health & Wellness',
    families: FAMILIES.warm,
    themeColor: '#6f7f6a',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'A calmer pace, expert hands and routines that help you reset.',
      navAbout: 'The space',
      navOfferings: 'Programmes',
      offeringsTitle: 'Services and programmes',
      galleryTitle: 'The space',
      aboutTitle: 'About the practice',
      reviewsTitle: 'What guests say',
      visitTitle: 'Book a session'
    }),
    cta: { primary: 'Book a session', secondary: 'See programmes' },
    offeringNoun: { singular: 'Programme', plural: 'Services and programmes' },
    serviceBusiness: true,
    offerings: [
      offering('Full Body Ayurvedic Massage', '₹1,800', '90 minutes with warm herbal oils.', '🌿'),
      offering('Yoga & Meditation Course', '₹4,500/month', 'Daily sessions with a certified instructor.', '🧘'),
      offering('Diet Consultation', '₹999', 'Personalised plan with follow-ups.', '🥗'),
      offering('Spa & Steam Therapy', '₹1,200', 'Steam, aroma relaxation and de-tan pack.', '♨️')
    ]
  },
  {
    id: 'gym-fitness',
    label: 'Gym, fitness & sports coaching',
    keywords: ['gym', 'fitness', 'trainer', 'crossfit', 'zumba', 'aerobics', 'sports academy', 'martial arts', 'personal training', 'weight loss'],
    category: 'Health & Wellness',
    families: FAMILIES.dark,
    themeColor: '#b7f36b',
    fontChoice: 'modern',
    layoutStyle: 'compact',
    rule: copyRule({
      tagline: 'Strong coaching, focused sessions and a room built for progress.',
      navAbout: 'The gym',
      navOfferings: 'Programmes',
      offeringsTitle: 'Training programmes',
      galleryTitle: 'Inside the gym',
      aboutTitle: 'The gym',
      reviewsTitle: 'Member results',
      visitTitle: 'Start training'
    }),
    cta: { primary: 'Book a trial', secondary: 'See programmes' },
    offeringNoun: { singular: 'Programme', plural: 'Programmes' },
    serviceBusiness: true,
    offerings: [
      offering('Personal Training', '₹6,000/month', 'One-to-one coaching with a progress plan.', '🏋️'),
      offering('Monthly Membership', '₹1,500', 'Full floor access and group classes.', '💪'),
      offering('Group Fitness Classes', '₹2,000/month', 'HIIT, strength and mobility batches.', '🤸'),
      offering('Diet & Recovery Plan', '₹1,200', 'Training-aligned nutrition guidance.', '🥗')
    ]
  },
  {
    id: 'doctors',
    label: 'Clinic, doctor & diagnostics',
    keywords: ['clinic', 'doctor', 'hospital', 'dental', 'dentist', 'medical', 'diagnostic', 'physician', 'pediatric', 'ortho', 'derma', 'gynae', 'ent', 'eye clinic', 'physiotherapy', 'health checkup'],
    category: 'Doctors',
    families: FAMILIES.trust,
    themeColor: '#0e7490',
    fontChoice: 'sans',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Clear consultations, careful diagnosis and appointments that respect your time.',
      navAbout: 'The clinic',
      navOfferings: 'Services',
      offeringsTitle: 'Consultations and services',
      galleryTitle: 'The clinic',
      aboutTitle: 'About the clinic',
      reviewsTitle: 'Patient feedback',
      visitTitle: 'Book a consultation'
    }),
    cta: { primary: 'Request appointment', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('General Consultation', '₹500', '30-minute OPD with a digital prescription.', '🩺'),
      offering('Full Health Check-up', '₹2,499', '60 parameters with a same-day report.', '🧪'),
      offering('Vaccination & Immunisation', '₹800 onwards', 'Cold-chain stored, approved vaccines.', '💉'),
      offering('Home Visit Consultation', '₹1,200', 'Ward-level care for elderly patients.', '🏠')
    ]
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy & medical supplies',
    keywords: ['pharmacy', 'chemist', 'medical store', 'medicine', 'drug store', 'surgical', 'medical equipment', 'health supplement'],
    category: 'Doctors',
    families: FAMILIES.clean,
    themeColor: '#16a34a',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Genuine medicines, trained staff and quick help when it matters.',
      navOfferings: 'Products',
      offeringsTitle: 'Medicines and supplies',
      galleryTitle: 'Inside the store',
      aboutTitle: 'About the store',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the store'
    }),
    cta: { primary: 'Call the store', secondary: 'Browse products' },
    offeringNoun: { singular: 'Item', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Prescription Medicines', 'As prescribed', 'Genuine stock with batch verification.', '💊'),
      offering('Health Supplements', '₹299 onwards', 'Vitamins, protein and daily wellness.', '🧴'),
      offering('Surgical Supplies', 'On request', 'Dressings, gloves and home-care items.', '🩹'),
      offering('Home Delivery', 'Free above ₹499', 'Local same-day delivery on call.', '🛵')
    ]
  },
  {
    id: 'home-services',
    label: 'Home services & repair',
    keywords: ['plumber', 'plumbing', 'electrician', 'electrical', 'carpenter', 'carpentry', 'painter', 'painting service', 'pest control', 'cleaning', 'appliance repair', 'handyman', 'ac service', 'ro service', 'sofa cleaning', 'home service', 'technician', 'repair'],
    category: 'Home Services',
    families: FAMILIES.dark,
    themeColor: '#2563eb',
    fontChoice: 'modern',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Reliable repairs and installations, done right the first time.',
      navOfferings: 'Services',
      offeringsTitle: 'What we do',
      galleryTitle: 'Recent work',
      aboutTitle: 'Why homes trust us',
      reviewsTitle: 'What customers say',
      visitTitle: 'Request a visit'
    }),
    cta: { primary: 'Request a call', secondary: 'See our services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('AC Service & Repair', '₹499 onwards', 'Gas top-up, filter wash and performance check.', '❄️'),
      offering('Plumbing & Leak Repair', '₹299 onwards', 'Taps, pipes, tanks and bathroom fittings.', '🔧'),
      offering('Electrical Work', '₹349 onwards', 'Wiring, switches, fans and safety checks.', '⚡'),
      offering('Deep Home Cleaning', '₹1,999 onwards', 'Kitchen, bathrooms, floors and upholstery.', '🧹')
    ]
  },
  {
    id: 'interior-design',
    label: 'Interior design & renovation',
    keywords: ['interior', 'interior designer', 'architect', 'renovation', 'modular kitchen', 'wardrobe', 'false ceiling', 'home decorator', 'turnkey interior'],
    category: 'Home Services',
    families: FAMILIES.luxury,
    themeColor: '#8a6d3b',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Thoughtful spaces, honest materials and finishing that holds up.',
      navAbout: 'The studio',
      navOfferings: 'Services',
      offeringsTitle: 'Design services',
      galleryTitle: 'Selected projects',
      aboutTitle: 'The studio',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Start a project'
    }),
    cta: { primary: 'Book a consultation', secondary: 'See projects' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Modular Kitchen', '₹1,20,000 onwards', 'Layout, carcass, shutters and fitting.', '🍳'),
      offering('Wardrobe & Storage', '₹45,000 onwards', 'Made-to-measure with soft-close hardware.', '🚪'),
      offering('False Ceiling & Lighting', '₹65/sq ft onwards', 'Clean lines with layered lighting.', '💡'),
      offering('Full Home Interior', 'On request', 'Design, material and site coordination.', '🏠')
    ]
  },
  {
    id: 'construction-materials',
    label: 'Construction & building materials',
    keywords: ['construction', 'contractor', 'civil contractor', 'cement', 'steel', 'tmt', 'bricks', 'sand', 'tiles', 'marble', 'hardware', 'building material', 'fabrication', 'welding'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#475569',
    fontChoice: 'sans',
    layoutStyle: 'compact',
    rule: copyRule({
      tagline: 'Site-ready materials, clear specifications and dependable supply.',
      navAbout: 'The company',
      navOfferings: 'Catalogue',
      offeringsTitle: 'Materials and supply',
      galleryTitle: 'Our yard',
      aboutTitle: 'Company profile',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Request a quote'
    }),
    cta: { primary: 'Send bulk enquiry', secondary: 'View catalogue' },
    offeringNoun: { singular: 'Item', plural: 'Catalogue' },
    serviceBusiness: false,
    offerings: [
      offering('OPC Cement', '₹380/bag onwards', 'Branded stock with batch details.', '🏗️'),
      offering('TMT Steel Bars', '₹58/kg onwards', 'Fe 500D, cut to site requirement.', '🔩'),
      offering('Tiles & Marble', '₹45/sq ft onwards', 'Floor, wall and countertop options.', '🧱'),
      offering('Hardware & Fittings', 'On request', 'Site consumables and finishing items.', '🔧')
    ]
  },
  {
    id: 'real-estate',
    label: 'Real estate & property',
    keywords: ['real estate', 'property', 'realtor', 'builder', 'flat', 'apartment', 'plot', 'rent', 'rental', 'pg', 'hostel', 'commercial space', 'site visit'],
    category: 'Real Estate',
    families: FAMILIES.luxury,
    themeColor: '#0f766e',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Clear property options, verified details and site visits that respect your time.',
      navAbout: 'The agency',
      navOfferings: 'Properties',
      offeringsTitle: 'Available properties',
      galleryTitle: 'Property gallery',
      aboutTitle: 'The agency',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Book a site visit'
    }),
    cta: { primary: 'Book a site visit', secondary: 'See properties' },
    offeringNoun: { singular: 'Property', plural: 'Properties' },
    serviceBusiness: true,
    offerings: [
      offering('2 BHK Apartment', '₹65 lakh onwards', 'Ready-to-move with parking and lift.', '🏢'),
      offering('Commercial Shop', '₹45,000/month', 'Main-road frontage with high footfall.', '🏪'),
      offering('Residential Plot', '₹32 lakh onwards', 'Clear title, demarcated and ready to build.', '📐'),
      offering('Rental Assistance', 'On request', 'Shortlist, visit and paperwork support.', '🔑')
    ]
  },
  {
    id: 'automobile',
    label: 'Automobile sales & service',
    keywords: ['car', 'bike', 'motor', 'automobile', 'vehicle', 'garage', 'tyre', 'tire', 'showroom', 'scooter', 'car wash', 'detailing', 'spare parts', 'workshop'],
    category: 'Automobile',
    families: FAMILIES.dark,
    themeColor: '#ea580c',
    fontChoice: 'modern',
    layoutStyle: 'compact',
    rule: copyRule({
      tagline: 'Straightforward vehicle care, genuine parts and work you can inspect.',
      navOfferings: 'Services',
      offeringsTitle: 'Vehicles and services',
      galleryTitle: 'On the floor',
      aboutTitle: 'About the workshop',
      reviewsTitle: 'What drivers say',
      visitTitle: 'Book a service'
    }),
    cta: { primary: 'Enquire now', secondary: 'See what we have' },
    offeringNoun: { singular: 'Vehicle', plural: 'Vehicles and services' },
    serviceBusiness: false,
    offerings: [
      offering('Full Service & Tuning', '₹2,499', 'Engine oil, filters, brake check and wash.', '🚗'),
      offering('Wheel Alignment & Balancing', '₹899', 'Laser alignment for a wobble-free drive.', '🛞'),
      offering('Denting & Painting', '₹3,500 onwards', 'Panel-beat with colour-matched paint.', '🎨'),
      offering('Battery Replacement', '₹4,200 onwards', 'Branded battery with fitting and warranty.', '🔋')
    ]
  },
  {
    id: 'electronics',
    label: 'Electronics, mobile & appliances',
    keywords: ['electronic', 'mobile', 'smartphone', 'laptop', 'computer', 'tv', 'television', 'appliance', 'gadget', 'inverter', 'camera', 'printer', 'cctv', 'ac dealer'],
    category: 'Electronics',
    families: FAMILIES.dark,
    themeColor: '#2563eb',
    fontChoice: 'modern',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Latest models, honest advice and setup that works from day one.',
      navOfferings: 'Products',
      offeringsTitle: 'Featured products',
      galleryTitle: 'In the store',
      aboutTitle: 'About the store',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the store'
    }),
    cta: { primary: 'Ask for price', secondary: 'Browse products' },
    offeringNoun: { singular: 'Device', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Smartphone Range', '₹8,999 onwards', 'Latest models with exchange options.', '📱'),
      offering('Laptop & Computer', '₹32,999 onwards', 'Home, office and student configurations.', '💻'),
      offering('LED TV & Audio', '₹18,999 onwards', 'Installation and wall mounting included.', '📺'),
      offering('CCTV & Smart Home', 'On request', 'Site survey, installation and app setup.', '📷')
    ]
  },
  {
    id: 'software-digital',
    label: 'Software, IT & digital services',
    keywords: ['software', 'website', 'web design', 'web development', 'app development', 'digital marketing', 'seo', 'social media', 'it company', 'erp', 'crm', 'cloud', 'hosting'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#4f46e5',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Practical digital systems, built around how your business actually works.',
      navAbout: 'The studio',
      navOfferings: 'Services',
      offeringsTitle: 'What we build',
      galleryTitle: 'Selected work',
      aboutTitle: 'The studio',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Start a project'
    }),
    cta: { primary: 'Book a discovery call', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Business Website', '₹24,999 onwards', 'Responsive site with CMS and SEO basics.', '🌐'),
      offering('Mobile App Development', 'On request', 'Android and iOS with a shared backend.', '📱'),
      offering('SEO & Digital Marketing', '₹15,000/month', 'Search, content and local visibility.', '📈'),
      offering('Cloud & IT Support', 'On request', 'Hosting, backups and ongoing maintenance.', '☁️')
    ]
  },
  {
    id: 'b2b-industrial',
    label: 'B2B supplier, manufacturer & industrial',
    keywords: ['wholesale', 'supplier', 'distributor', 'manufacturer', 'factory', 'industrial', 'machinery', 'machine', 'parts', 'tools', 'chemical', 'plastic', 'metal', 'exporter', 'importer', 'raw material', 'bulk', 'trading'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#334155',
    fontChoice: 'sans',
    layoutStyle: 'compact',
    rule: copyRule({
      tagline: 'Consistent supply, clear specifications and a team that answers.',
      navAbout: 'The company',
      navOfferings: 'Catalogue',
      offeringsTitle: 'Product catalogue',
      galleryTitle: 'Our facility',
      aboutTitle: 'Company profile',
      reviewsTitle: 'Buyer feedback',
      visitTitle: 'Talk to sales'
    }),
    cta: { primary: 'Send bulk enquiry', secondary: 'View catalogue' },
    offeringNoun: { singular: 'Line item', plural: 'Catalogue' },
    serviceBusiness: false,
    offerings: [
      offering('Industrial Machine Parts', 'On request', 'Made to drawing with material traceability.', '⚙️'),
      offering('Custom Fabrication', 'On request', 'Sheet metal, welding and finishing.', '🔧'),
      offering('Bulk Raw Material', 'On request', 'Consistent grades with dispatch schedules.', '📦'),
      offering('Export Packaging', 'On request', 'Transit-safe packing and documentation.', '🚢')
    ]
  },
  {
    id: 'packaging-printing',
    label: 'Packaging, printing & stationery',
    keywords: ['packaging', 'printing', 'printer', 'corrugated', 'box', 'label', 'stationery', 'signage', 'flex', 'brochure', 'visiting card', 'offset'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#0891b2',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Sharp print, dependable packaging and deadlines that hold.',
      navAbout: 'The press',
      navOfferings: 'Products',
      offeringsTitle: 'Print and packaging',
      galleryTitle: 'From the press',
      aboutTitle: 'About the press',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Request a quote'
    }),
    cta: { primary: 'Request a quote', secondary: 'See products' },
    offeringNoun: { singular: 'Product', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Corrugated Boxes', '₹28/piece onwards', '5-ply, custom printing, bulk MOQ.', '📦'),
      offering('Custom Labels', 'On request', 'Product labels with durable finish.', '🏷️'),
      offering('Flex & Signage', '₹25/sq ft onwards', 'Outdoor-safe print and installation.', '🪧'),
      offering('Stationery Supply', 'On request', 'Office print with monthly billing.', '🖨️')
    ]
  },
  {
    id: 'agriculture',
    label: 'Agriculture, seeds & garden',
    keywords: ['agriculture', 'farmer', 'seeds', 'fertilizer', 'pesticide', 'tractor', 'irrigation', 'nursery', 'plant', 'garden', 'agro', 'farm equipment'],
    category: 'B2B Suppliers',
    families: FAMILIES.warm,
    themeColor: '#3f6b3a',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Field-tested inputs, practical advice and stock ready for the season.',
      navAbout: 'The company',
      navOfferings: 'Products',
      offeringsTitle: 'Farm inputs',
      galleryTitle: 'In the field',
      aboutTitle: 'About the company',
      reviewsTitle: 'Farmer feedback',
      visitTitle: 'Visit the store'
    }),
    cta: { primary: 'Call for stock', secondary: 'See products' },
    offeringNoun: { singular: 'Product', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Certified Seeds', 'On request', 'Season-ready varieties with germination data.', '🌱'),
      offering('Fertilizer & Nutrients', 'On request', 'Balanced blends for local soil types.', '🌾'),
      offering('Tractor & Farm Parts', 'On request', 'Common spares and attachments.', '🚜'),
      offering('Irrigation Equipment', 'On request', 'Drip, sprinkler and pump fittings.', '💧')
    ]
  },
  {
    id: 'logistics',
    label: 'Logistics, transport & movers',
    keywords: ['transport', 'logistics', 'courier', 'packers', 'movers', 'cargo', 'shipping', 'taxi', 'fleet', 'warehouse', 'delivery service'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#1d4ed8',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'On-time movement, careful handling and a clear status at every step.',
      navAbout: 'The company',
      navOfferings: 'Services',
      offeringsTitle: 'Logistics services',
      galleryTitle: 'Our fleet',
      aboutTitle: 'Company profile',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Get a quote'
    }),
    cta: { primary: 'Get a quote', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Local Transport', 'On request', 'Same-city pickups with tracked vehicles.', '🚚'),
      offering('Packers & Movers', 'On request', 'Packing, loading and safe delivery.', '📦'),
      offering('Cargo & Freight', 'On request', 'Part-load and full-load movement.', '🚛'),
      offering('Warehousing', 'On request', 'Short-term storage with inventory updates.', '🏭')
    ]
  },
  {
    id: 'education',
    label: 'Education, coaching & classes',
    keywords: ['school', 'academy', 'coaching', 'tuition', 'institute', 'college', 'learning', 'classes', 'tutorial', 'spoken english', 'ielts', 'coding class', 'music class', 'dance class', 'art class'],
    category: 'Education',
    families: FAMILIES.clean,
    themeColor: '#7c3aed',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Clear teaching, small batches and progress you can actually see.',
      navAbout: 'The academy',
      navOfferings: 'Courses',
      offeringsTitle: 'Courses and programmes',
      galleryTitle: 'Inside the academy',
      aboutTitle: 'About the academy',
      reviewsTitle: 'Student feedback',
      visitTitle: 'Enquire for admission'
    }),
    cta: { primary: 'Enquire for admission', secondary: 'See courses' },
    offeringNoun: { singular: 'Course', plural: 'Courses' },
    serviceBusiness: true,
    offerings: [
      offering('Foundation Batch', '₹6,000/month', 'All subjects, weekly tests and doubt sessions.', '📚'),
      offering('Test Prep Crash Course', '₹18,000', '60-day syllabus sprint with mock tests.', '📝'),
      offering('Spoken English & IELTS', '₹8,500', 'Speaking practice with band-score feedback.', '🗣️'),
      offering('Coding for School Kids', '₹4,500/month', 'Project-based Scratch to Python batches.', '💻')
    ]
  },
  {
    id: 'travel-hotel',
    label: 'Travel, hotel & hospitality',
    keywords: ['travel', 'tour', 'holiday', 'trip', 'visa', 'ticket', 'flight', 'honeymoon', 'tour package', 'travel agency', 'itinerary'],
    category: 'Travel Booking',
    families: FAMILIES.bold,
    themeColor: '#0e7490',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Well-planned stays and trips, with the details handled before you ask.',
      navAbout: 'About us',
      navOfferings: 'Packages',
      offeringsTitle: 'Travel packages',
      galleryTitle: 'Destinations',
      aboutTitle: 'About us',
      reviewsTitle: 'Traveller feedback',
      visitTitle: 'Plan your trip'
    }),
    cta: { primary: 'Enquire now', secondary: 'See packages' },
    offeringNoun: { singular: 'Package', plural: 'Travel packages' },
    serviceBusiness: true,
    offerings: [
      offering('Domestic Holiday Package', '₹24,500 onwards', 'Stay, transfers and guided sightseeing.', '🏔️'),
      offering('International Package', 'On request', 'Visa, stay and curated experiences.', '✈️'),
      offering('Visa Assistance', 'On request', 'Document check and appointment support.', '🛂'),
      offering('Hotel & Resort Booking', 'On request', 'Room options for every budget.', '🏨')
    ]
  },
  {
    id: 'wedding-events',
    label: 'Wedding & event services',
    keywords: ['wedding', 'shaadi', 'marriage', 'event', 'decorator', 'caterer', 'planner', 'invitation', 'birthday', 'party', 'anchor', 'dj', 'banquet hall'],
    category: 'Wedding Planning',
    families: FAMILIES.luxury,
    themeColor: '#be123c',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Celebrations planned with a calm hand and an eye for the details.',
      navAbout: 'Our story',
      navOfferings: 'Services',
      offeringsTitle: 'Wedding services',
      galleryTitle: 'Celebrations',
      aboutTitle: 'Our story',
      reviewsTitle: 'What families say',
      visitTitle: 'Start planning'
    }),
    cta: { primary: 'Enquire now', secondary: 'See the portfolio' },
    offeringNoun: { singular: 'Service', plural: 'Wedding services' },
    serviceBusiness: true,
    offerings: [
      offering('Complete Wedding Package', 'On request', 'Venue, decor, catering and coordination.', '💍'),
      offering('Mandap & Stage Decor', '₹45,000 onwards', 'Fresh flowers, drapes and lighting.', '🌸'),
      offering('Catering (per plate)', '₹750 onwards', 'Multi-cuisine menu with live counters.', '🍽️'),
      offering('Invitation Design', 'On request', 'Print and digital invites with matching stationery.', '💌')
    ]
  },
  {
    id: 'photography',
    label: 'Photography & videography',
    keywords: ['photography', 'photographer', 'photo studio', 'videography', 'videographer', 'drone', 'album', 'cinematic', 'pre wedding', 'product shoot', 'portrait studio'],
    category: 'Wedding Planning',
    families: FAMILIES.luxury,
    themeColor: '#111827',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Honest frames, careful lighting and stories that still feel alive years later.',
      navAbout: 'The studio',
      navOfferings: 'Portfolio',
      offeringsTitle: 'Photography services',
      galleryTitle: 'Selected work',
      aboutTitle: 'The studio',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Check availability'
    }),
    cta: { primary: 'Check availability', secondary: 'See portfolio' },
    offeringNoun: { singular: 'Shoot', plural: 'Photography services' },
    serviceBusiness: true,
    offerings: [
      offering('Wedding Photography', '₹65,000 onwards', 'Two-day coverage with edited album.', '📸'),
      offering('Pre-Wedding Shoot', '₹25,000 onwards', 'Location, styling and 30 edited frames.', '💑'),
      offering('Product Photography', '₹1,500/set onwards', 'Catalogue-ready white-background shots.', '📦'),
      offering('Cinematic Film', '₹45,000 onwards', '4K highlight film with sound design.', '🎬')
    ]
  },
  {
    id: 'professional-services',
    label: 'Professional & legal services',
    keywords: ['chartered accountant', 'ca firm', 'tax consultant', 'gst', 'audit', 'lawyer', 'advocate', 'legal', 'consultant', 'consulting', 'company registration', 'compliance', 'company secretary', 'notary'],
    category: 'B2B Suppliers',
    families: FAMILIES.trust,
    themeColor: '#1e3a8a',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Clear advice, careful paperwork and deadlines handled without drama.',
      navAbout: 'The firm',
      navOfferings: 'Services',
      offeringsTitle: 'Professional services',
      galleryTitle: 'The firm',
      aboutTitle: 'About the firm',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Book a consultation'
    }),
    cta: { primary: 'Book a consultation', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Income Tax Filing', '₹1,500 onwards', 'Return preparation and e-filing support.', '🧾'),
      offering('GST Registration & Returns', '₹2,500 onwards', 'Registration, monthly filing and records.', '📊'),
      offering('Audit & Compliance', 'On request', 'Statutory audit and compliance calendar.', '⚖️'),
      offering('Legal Consultation', '₹1,000 onwards', 'Document review and practical next steps.', '📜')
    ]
  },
  {
    id: 'finance-insurance',
    label: 'Finance, loan & insurance',
    keywords: ['finance', 'loan', 'insurance', 'mutual fund', 'investment', 'bank', 'credit', 'stock broker', 'financial advisor', 'wealth'],
    category: 'B2B Suppliers',
    families: FAMILIES.trust,
    themeColor: '#0f766e',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Straight answers on money, cover and the next sensible step.',
      navAbout: 'About us',
      navOfferings: 'Services',
      offeringsTitle: 'Financial services',
      galleryTitle: 'The office',
      aboutTitle: 'About us',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Talk to an advisor'
    }),
    cta: { primary: 'Talk to an advisor', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Home Loan Assistance', 'On request', 'Eligibility, paperwork and bank comparison.', '🏠'),
      offering('Business Loan', 'On request', 'Working capital and expansion options.', '💼'),
      offering('Insurance Planning', 'On request', 'Health, life and business cover review.', '🛡️'),
      offering('Investment Planning', 'On request', 'Goal-based portfolio guidance.', '📈')
    ]
  },
  {
    id: 'furniture-decor',
    label: 'Furniture & home decor',
    keywords: ['furniture', 'sofa', 'bed', 'mattress', 'home decor', 'curtain', 'carpet', 'lighting', 'decor', 'handicraft', 'handmade', 'pottery', 'painting', 'artisan'],
    category: 'Handicrafts & Art',
    families: FAMILIES.warm,
    themeColor: '#92400e',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Well-made pieces and warm finishes that make a room feel finished.',
      navAbout: 'The studio',
      navOfferings: 'Collections',
      offeringsTitle: 'Featured pieces',
      galleryTitle: 'In the studio',
      aboutTitle: 'The studio',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the studio'
    }),
    cta: { primary: 'Enquire now', secondary: 'See collections' },
    offeringNoun: { singular: 'Piece', plural: 'Collections' },
    serviceBusiness: false,
    offerings: [
      offering('Sofa Set', '₹24,000 onwards', 'Made-to-order fabric and size options.', '🛋️'),
      offering('Dining Table', '₹18,500 onwards', 'Solid wood with a durable finish.', '🪑'),
      offering('Mattress', '₹8,999 onwards', 'Support-first options with trial.', '🛏️'),
      offering('Custom Furniture', 'On request', 'Designed to your room and material.', '🪵')
    ]
  },
  {
    id: 'laundry-cleaning',
    label: 'Laundry & cleaning',
    keywords: ['laundry', 'dry clean', 'dry cleaning', 'washing', 'ironing', 'cleaning service', 'housekeeping', 'sanitization', 'deep clean'],
    category: 'Home Services',
    families: FAMILIES.clean,
    themeColor: '#0284c7',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Careful cleaning, clear pricing and pickup that fits your day.',
      navOfferings: 'Services',
      offeringsTitle: 'Cleaning services',
      galleryTitle: 'Our process',
      aboutTitle: 'About us',
      reviewsTitle: 'What customers say',
      visitTitle: 'Book a pickup'
    }),
    cta: { primary: 'Book a pickup', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Dry Cleaning', '₹99/piece onwards', 'Garment-wise care with stain treatment.', '🧥'),
      offering('Wash & Fold', '₹59/kg', 'Sorted wash, dry and neat folding.', '🧺'),
      offering('Steam Ironing', '₹15/piece onwards', 'Crisp finish with pickup and delivery.', '👔'),
      offering('Home Deep Cleaning', '₹1,999 onwards', 'Kitchen, bathrooms and living areas.', '🧽')
    ]
  },
  {
    id: 'pets',
    label: 'Pet care & veterinary',
    keywords: ['pet', 'dog', 'cat', 'veterinary', 'vet', 'pet shop', 'grooming', 'aquarium', 'pet food'],
    category: 'Health & Wellness',
    families: FAMILIES.warm,
    themeColor: '#b45309',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Gentle care, practical advice and a calmer visit for pets and people.',
      navAbout: 'The clinic',
      navOfferings: 'Services',
      offeringsTitle: 'Pet care services',
      galleryTitle: 'Happy visitors',
      aboutTitle: 'About the clinic',
      reviewsTitle: 'Pet parent feedback',
      visitTitle: 'Book a visit'
    }),
    cta: { primary: 'Book a visit', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Veterinary Consultation', '₹500', 'Check-up with a clear treatment plan.', '🩺'),
      offering('Pet Grooming', '₹799 onwards', 'Bath, trim and coat care.', '🐕'),
      offering('Pet Food & Supplies', '₹299 onwards', 'Trusted brands and daily essentials.', '🦴'),
      offering('Vaccination', '₹800 onwards', 'Schedule-based protection for pets.', '💉')
    ]
  },
  {
    id: 'books-sports',
    label: 'Books, stationery, sports & gifts',
    keywords: ['book store', 'books', 'stationery', 'sports', 'sports equipment', 'toy', 'toy shop', 'music instrument', 'hobby'],
    category: 'Other',
    families: FAMILIES.bold,
    themeColor: '#f59e0b',
    fontChoice: 'sans',
    layoutStyle: 'compact',
    rule: copyRule({
      tagline: 'Useful finds, honest picks and a shop worth browsing.',
      navOfferings: 'Products',
      offeringsTitle: 'In the shop',
      galleryTitle: 'Inside the shop',
      aboutTitle: 'About the shop',
      reviewsTitle: 'What customers say',
      visitTitle: 'Visit the shop'
    }),
    cta: { primary: 'Call the store', secondary: 'Browse products' },
    offeringNoun: { singular: 'Product', plural: 'Products' },
    serviceBusiness: false,
    offerings: [
      offering('Books & Guides', '₹199 onwards', 'Curated titles for every age.', '📚'),
      offering('School Supplies', '₹49 onwards', 'Notebooks, pens and project material.', '✏️'),
      offering('Sports Gear', '₹499 onwards', 'Beginner to club-level equipment.', '🏏'),
      offering('Toys & Gifts', '₹199 onwards', 'Thoughtful picks for every occasion.', '🎁')
    ]
  },
  {
    id: 'security-manpower',
    label: 'Security, staffing & facility services',
    keywords: ['security', 'guard', 'manpower', 'staffing', 'recruitment', 'placement', 'facility management', 'housekeeping agency'],
    category: 'B2B Suppliers',
    families: FAMILIES.clean,
    themeColor: '#334155',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Trained people, clear supervision and cover you can rely on.',
      navAbout: 'The company',
      navOfferings: 'Services',
      offeringsTitle: 'Staffing services',
      galleryTitle: 'Our teams',
      aboutTitle: 'Company profile',
      reviewsTitle: 'Client feedback',
      visitTitle: 'Request staff'
    }),
    cta: { primary: 'Request a quote', secondary: 'See services' },
    offeringNoun: { singular: 'Service', plural: 'Services' },
    serviceBusiness: true,
    offerings: [
      offering('Security Guards', 'On request', 'Trained, verified and supervised cover.', '🛡️'),
      offering('Housekeeping Staff', 'On request', 'Daily and periodic cleaning teams.', '🧹'),
      offering('Recruitment Support', 'On request', 'Sourcing, screening and joining.', '👥'),
      offering('Facility Management', 'On request', 'Single point of contact for sites.', '🏢')
    ]
  },
  {
    id: 'ngo-social',
    label: 'NGO, trust & community',
    keywords: ['ngo', 'trust', 'foundation', 'charity', 'social', 'welfare', 'religious', 'temple', 'church', 'mosque', 'community'],
    category: 'Other',
    families: FAMILIES.warm,
    themeColor: '#0f766e',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Community work, transparent effort and ways to take part.',
      navAbout: 'Our work',
      navOfferings: 'Programmes',
      offeringsTitle: 'Programmes and initiatives',
      galleryTitle: 'From the field',
      aboutTitle: 'Our work',
      reviewsTitle: 'Community voices',
      visitTitle: 'Get involved'
    }),
    cta: { primary: 'Get involved', secondary: 'See programmes' },
    offeringNoun: { singular: 'Programme', plural: 'Programmes' },
    serviceBusiness: true,
    offerings: [
      offering('Community Programme', 'On request', 'Local initiatives with clear outcomes.', '🤝'),
      offering('Donation Support', 'On request', 'Transparent use of every contribution.', '💚'),
      offering('Volunteer Sign-up', 'On request', 'Weekend and project-based roles.', '🙋'),
      offering('Awareness Event', 'On request', 'Camps, drives and community meets.', '📣')
    ]
  },
  {
    id: 'hotel-stay',
    label: 'Hotels, resorts & stays',
    keywords: ['hotel', 'hotels', 'resort', 'guest house', 'guesthouse', 'homestay', 'lodge', 'rooms', 'stay', 'accommodation', 'banquet', 'banquet hall', 'service apartment', 'wedding venue', 'convention'],
    category: 'Travel Booking',
    families: FAMILIES.luxury,
    themeColor: '#0f766e',
    fontChoice: 'serif',
    layoutStyle: 'spacious',
    rule: copyRule({
      tagline: 'Comfortable rooms, thoughtful service and a stay that feels easy from check-in to checkout.',
      navAbout: 'About the stay',
      navOfferings: 'Rooms',
      offeringsTitle: 'Rooms & stays',
      galleryTitle: 'The property',
      aboutTitle: 'About the stay',
      reviewsTitle: 'Guest feedback',
      visitTitle: 'Check availability'
    }),
    cta: { primary: 'Check availability', secondary: 'See rooms' },
    offeringNoun: { singular: 'Stay', plural: 'Rooms & stays' },
    serviceBusiness: true,
    offerings: [
      offering('Deluxe Room', '₹2,800/night onwards', 'Comfortable double room with daily housekeeping.', '🛏️'),
      offering('Executive Room', '₹4,500/night onwards', 'Extra space with work desk and seating.', '🏨'),
      offering('Family Suite', '₹7,500/night onwards', 'Separate sitting area with extra beds on request.', '🛋️'),
      offering('Banquet & Event Hall', 'On request', 'Function space for celebrations and meetings.', '🎉')
    ]
  },
  {
    id: 'solar-energy',
    label: 'Solar, inverter & energy',
    keywords: ['solar', 'solar panel', 'solar panels', 'rooftop solar', 'solar installation', 'inverter', 'battery', 'renewable energy', 'ev charger', 'solar water heater', 'clean energy', 'net metering'],
    category: 'Home Services',
    families: FAMILIES.clean,
    themeColor: '#ca8a04',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Clean, reliable power with a system sized for your roof and your bills.',
      navAbout: 'Why solar',
      navOfferings: 'Solutions',
      offeringsTitle: 'Solar solutions',
      galleryTitle: 'Our installations',
      aboutTitle: 'About the company',
      reviewsTitle: 'What owners say',
      visitTitle: 'Book a site visit'
    }),
    cta: { primary: 'Book a site visit', secondary: 'See solutions' },
    offeringNoun: { singular: 'Solution', plural: 'Solar solutions' },
    serviceBusiness: true,
    offerings: [
      offering('Rooftop Solar System', '₹45,000/kW onwards', 'Design, mounting, wiring and net-meter support.', '☀️'),
      offering('Solar Water Heater', '₹18,500 onwards', 'Flat-plate or evacuated tube heater with fitting.', '🚿'),
      offering('Inverter & Battery Setup', '₹12,000 onwards', 'Home backup sized to your essential load.', '🔋'),
      offering('Solar Maintenance & Cleaning', '₹1,500 onwards', 'Panel wash, connector check and output review.', '🧽')
    ]
  },
  {
    id: 'florist-gifts',
    label: 'Florist, gifts & celebrations',
    keywords: ['florist', 'flower shop', 'flowers', 'bouquet', 'flower decoration', 'wedding flowers', 'gift', 'gift shop', 'gift store', 'gifts', 'gift hamper', 'gift hampers', 'hampers', 'balloons', 'gift items'],
    category: 'Other',
    families: FAMILIES.warm,
    themeColor: '#db2777',
    fontChoice: 'serif',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Fresh flowers, thoughtful gifts and hampers packed with care.',
      navOfferings: 'Gifts & flowers',
      offeringsTitle: 'Flowers & gift hampers',
      galleryTitle: 'Our arrangements',
      aboutTitle: 'About the shop',
      reviewsTitle: 'What customers say',
      visitTitle: 'Order or visit'
    }),
    cta: { primary: 'Order now', secondary: 'See collections' },
    offeringNoun: { singular: 'Gift', plural: 'Flowers & gifts' },
    serviceBusiness: false,
    offerings: [
      offering('Fresh Rose Bouquet', '₹499 onwards', 'Seasonal roses hand-tied with wrapping.', '🌹'),
      offering('Birthday Gift Hamper', '₹1,299 onwards', 'Chocolates, flowers and keepsake packing.', '🎁'),
      offering('Wedding Flower Decoration', '₹8,000 onwards', 'Stage, entrance and car decor options.', '🌸'),
      offering('Same-Day Flower Box', '₹999 onwards', 'Choose colours; call to confirm availability.', '💐')
    ]
  },
  {
    id: 'other',
    label: 'Local business',
    keywords: [],
    category: 'Other',
    families: FAMILIES.clean,
    themeColor: '#0d9488',
    fontChoice: 'sans',
    layoutStyle: 'standard',
    rule: copyRule({
      tagline: 'Quality products and services, with a team that answers.',
      navOfferings: 'Offerings',
      offeringsTitle: 'Products and services',
      galleryTitle: 'Gallery',
      aboutTitle: 'About us',
      reviewsTitle: 'What customers say',
      visitTitle: 'Get in touch'
    }),
    cta: { primary: 'Contact us', secondary: 'See offerings' },
    offeringNoun: { singular: 'Offering', plural: 'Products and services' },
    serviceBusiness: false,
    offerings: [
      offering('Signature Package', '₹1,999', 'Our most requested service, done end-to-end.', '◆'),
      offering('Premium Offering', '₹1,999', 'Priority handling with extended support.', '★'),
      offering('Value Pack', '₹499', 'Everyday essentials at honest pricing.', '●'),
      offering('New Arrival', '₹1,499', 'Freshly added — ask us for details.', '✦')
    ]
  }
]

const BY_ID = new Map(ARCHETYPES.map((item) => [item.id, item]))

const CATEGORY_FALLBACK: Record<string, string> = {
  'Grocery & Essentials': 'grocery',
  Restaurants: 'restaurant',
  'Home Services': 'home-services',
  'Textiles & Apparel': 'fashion',
  'Food & Sweets': 'sweets',
  'Food & Beverages': 'cafe-bakery',
  Automobile: 'automobile',
  Electronics: 'electronics',
  'Health & Wellness': 'spa-wellness',
  'Handicrafts & Art': 'furniture-decor',
  'Beauty & Personal Care': 'beauty-salon',
  'Real Estate': 'real-estate',
  Doctors: 'doctors',
  'Wedding Planning': 'wedding-events',
  Education: 'education',
  'Travel Booking': 'travel-hotel',
  'B2B Suppliers': 'b2b-industrial',
  'Repair Services': 'home-services',
  Other: 'other'
}

// Unified directory categories -> closest website archetype. IndiaMART sectors
// not listed here are B2B product catalogues, so they open as b2b-industrial.
const DIRECTORY_ARCHETYPE_FALLBACK: Record<string, string> = {
  // Justdial top-level groups
  Accommodation: 'hotel-stay',
  Astrology: 'other',
  'Automobiles & Two Wheelers': 'automobile',
  'Beauty, Fitness & Sports': 'beauty-salon',
  'Business & Legal': 'professional-services',
  'Events & Weddings': 'wedding-events',
  'Food & Restaurants': 'restaurant',
  'Health & Medical': 'doctors',
  'Transportation & Shipping': 'logistics',
  Travel: 'travel-hotel',
  'Building and Construction': 'construction-materials',
  Others: 'other',
  // IndiaMART sectors
  'Hospital & Diagnostics': 'doctors',
  'Hospital,Clinic & Consultation': 'doctors',
  'Industrial Plants & Machinery': 'b2b-industrial',
  'Industrial Supplies': 'b2b-industrial',
  'Building & Construction': 'construction-materials',
  'Apparel & Garments': 'fashion',
  'Electronics & Electrical': 'electronics',
  'Packaging Machines & Goods': 'packaging-printing',
  'Furniture & Supplies': 'furniture-decor',
  'Automobile, Parts & Spares': 'automobile',
  'Bicycle, Rickshaw & Spares': 'automobile',
  'Agriculture & Farming': 'agriculture',
  'Housewares & Supplies': 'furniture-decor',
  'Handicrafts & Decoratives': 'furniture-decor',
  'Textiles, Yarn & Fabrics': 'fashion',
  'Books & Stationery': 'books-sports',
  'Cosmetics & Personal Care': 'beauty-salon',
  'Home Textile & Furnishing': 'furniture-decor',
  'Computer & IT Solutions': 'software-digital',
  'Gems, Jewelry & Astrology': 'jewellery',
  'Herbal & Ayurvedic Product': 'spa-wellness',
  'Security Systems & Services': 'security-manpower',
  'Sports Goods, Toys & Games': 'books-sports',
  'Telecom Equipment & Goods': 'electronics',
  'Electronics Components': 'electronics',
  'Electrical Equipment': 'electronics',
  'Bags, Belts & Wallets': 'fashion',
  'Event Planner & Organizer': 'wedding-events',
  'IT & Telecom Services': 'software-digital',
  'Transportation & Logistics': 'logistics',
  'Business & Audit Services': 'finance-insurance',
  'Financial & Legal Services': 'finance-insurance',
  'Education & Training': 'education',
  'Travel, Tourism & Hotels': 'travel-hotel',
  'Call Center & BPO Services': 'professional-services',
  'Architecture & Interiors': 'interior-design',
  'HR Planning & Recruitment': 'professional-services',
  'Rail, Shipping & Aviation': 'logistics',
  'House Keeping Services': 'laundry-cleaning',
  'Leather Products': 'fashion',
  'Contractors & Freelancers': 'home-services',
  'Media, PR & Publishing': 'professional-services',
  'Product Rental & Leasing': 'professional-services',
  'Fashion Accessories & Gear': 'fashion',
  'Kitchen Utensils & Appliances': 'furniture-decor',
  'Drugs & Pharmaceuticals': 'pharmacy',
  'Marble, Granite & Stones': 'construction-materials',
  'Paper & Paper Products': 'packaging-printing',
  'R&D and Testing Labs': 'b2b-industrial'
}

const DIRECTORY_ARCHETYPE_FALLBACK_LOWER = new Map(
  Object.entries(DIRECTORY_ARCHETYPE_FALLBACK).map(([name, archetype]) => [name.toLowerCase(), archetype] as const)
)

function directoryFallbackArchetype(category: string): string {
  const lower = category.toLowerCase()
  const mapped = DIRECTORY_ARCHETYPE_FALLBACK_LOWER.get(lower)
  if (mapped) return mapped
  const info = categoryInfo(category)
  if (info?.sources.includes('indiamart')) return 'b2b-industrial'
  return 'other'
}

// Extra trade words that only apply to the Directory categories. Keeping them
// separate from the original QuickFind keyword sets guarantees existing
// listings classify exactly as before.
const DIRECTORY_ARCHETYPE_KEYWORDS: Record<string, string[]> = {
  'construction-materials': [
    'concrete', 'ready mixed', 'building', 'building construction', 'civil work',
    'infrastructure', 'plywood', 'paints', 'sanitary', 'sanitary ware'
  ],
  'interior-design': ['interior decorator', 'interior decoration', 'office interior', 'home interior', 'interior designers'],
  education: ['education', 'training', 'educational', 'tutor', 'vocational', 'computer training', 'it training', 'online education', 'skill development'],
  automobile: ['bicycle', 'cycle', 'rickshaw', 'two wheeler', 'spares', 'automobile parts', 'vehicle parts'],
  'books-sports': ['book', 'book shop', 'book shops', 'sports goods', 'toys', 'games', 'board games', 'fitness equipment', 'gym equipment'],
  'furniture-decor': [
    'houseware', 'housewares', 'kitchen utensils', 'utensil', 'utensils', 'cookware',
    'tableware', 'dinnerware', 'crockery', 'kitchenware', 'home textile', 'furnishing',
    'furnishings', 'handicrafts', 'decoratives', 'decorative', 'gift', 'gifts'
  ],
  pharmacy: ['pharmaceutical', 'pharmaceuticals', 'drugs', 'medicine', 'medicines', 'pharma', 'medical supplies'],
  'beauty-salon': ['beauty', 'cosmetic', 'personal care', 'salon', 'makeup', 'spa'],
  'gym-fitness': ['fitness', 'gym', 'gyms', 'yoga', 'sports fitness'],
  'laundry-cleaning': ['house keeping', 'housekeeping', 'house keeping services', 'housekeeping services', 'cleaning', 'sanitation'],
  'home-services': ['contractor', 'contractors', 'freelancer', 'freelancers', 'home services', 'repair', 'maintenance'],
  'professional-services': [
    'business', 'legal', 'consultant', 'consultants', 'consulting', 'audit', 'tax', 'corporate',
    'hr', 'human resource', 'recruitment', 'staffing', 'placement', 'rental', 'renting', 'leasing', 'product rental'
  ],
  'finance-insurance': ['finance', 'financial', 'insurance', 'audit', 'tax', 'accounting', 'banking', 'business services'],
  'software-digital': ['computer', 'computer & it', 'it solutions', 'it services', 'it & telecom', 'software', 'digital', 'telecom services'],
  logistics: ['transportation', 'transport', 'shipping', 'logistics', 'courier', 'freight', 'rail', 'railroad', 'railway', 'train', 'locomotive', 'aviation', 'packers', 'movers'],
  'travel-hotel': ['travel', 'tourism', 'tour', 'hotel', 'hotels', 'resort', 'accommodation', 'hospitality', 'bike on rent', 'bike rental', 'car rental', 'cab rental', 'rental'],
  'hotel-stay': ['accommodation', 'hotel', 'hotels', 'resort', 'guest house', 'stay'],
  restaurant: ['food', 'restaurant', 'restaurants', 'food & restaurants', 'cafe', 'catering'],
  'wedding-events': ['wedding', 'weddings', 'event', 'events', 'event planner', 'event organizer', 'wedding planner', 'party'],
  doctors: ['health', 'medical', 'hospital', 'doctor', 'doctors', 'clinic', 'diagnostics', 'consultation'],
  jewellery: ['jewelry', 'jewellery', 'jewel', 'jewels', 'fashion jewellery', 'imitation jewellery', 'gems', 'gemstones', 'gold', 'diamond'],
  fashion: ['apparel', 'garments', 'textiles', 'textile', 'yarn', 'fabrics', 'fabric', 'fashion', 'accessories', 'bags', 'belts', 'wallets', 'leather', 'thread', 'sewing', 'tailoring', 'embroidery'],
  electronics: ['electronics', 'electronic', 'electrical', 'telecom', 'equipment', 'components', 'switch', 'switchgear', 'circuit', 'cable', 'wire', 'lights', 'lighting', 'fan', 'motor', 'pump'],
  'b2b-industrial': [
    'industrial', 'industries', 'machinery', 'machines', 'mechanical', 'parts', 'spares',
    'chemicals', 'dyes', 'solvents', 'metals', 'alloys', 'minerals', 'tools', 'engineering',
    'lab instruments', 'supplies', 'packaging', 'r&d', 'testing'
  ],
  agriculture: ['agriculture', 'farming', 'agri', 'seeds', 'fertilizer', 'tractor', 'irrigation', 'nursery'],
  'packaging-printing': ['packaging', 'packaging machines', 'packaging goods', 'paper', 'paper products', 'printing', 'labels', 'packing'],
  'security-manpower': ['security', 'security systems', 'manpower', 'surveillance', 'safety']
}

// Extra recognition vocabulary for the free-form requirement brief. This is
// deliberately kept separate from the existing name/subcategory scoring so
// older listings classify exactly as before. It covers Indian business types
// and Hinglish terms across all 38 trade archetypes.
const REQUIREMENT_ARCHETYPE_KEYWORDS: Record<string, string[]> = {
  grocery: [
    'kirana', 'kirana store', 'grocery', 'groceries', 'supermarket', 'super market', 'general store',
    'provision store', 'ration', 'ration shop', 'daily needs', 'vegetables', 'sabzi', 'fruits', 'phal',
    'dairy', 'milk', 'doodh', 'paneer', 'ghee', 'staples', 'atta', 'dal', 'chawal', 'rice',
    'flour mill', 'atta chakki', 'oil mill', 'masala', 'papad', 'pickle', 'achar', 'dry fruit',
    'dry fruits', 'mini mart', 'mart', 'water supplier', 'water plant', 'mineral water', 'cold storage'
  ],
  restaurant: [
    'restaurant', 'restro', 'dhaba', 'biryani', 'pizza', 'burger', 'dining', 'dine', 'eatery',
    'food court', 'cuisine', 'thali', 'tiffin', 'tiffin service', 'canteen', 'mess', 'caterer',
    'catering', 'kebab', 'tandoor', 'tandoori', 'north indian', 'south indian', 'chinese',
    'punjabi', 'gujarati', 'rajasthani', 'seafood', 'fish', 'chicken', 'mutton', 'meat',
    'street food', 'chaat', 'pani puri', 'roll', 'momos', 'chowmein', 'shawarma', 'mandi', 'khana'
  ],
  'cafe-bakery': [
    'cafe', 'coffee', 'tea', 'chai', 'tea stall', 'tapri', 'juice', 'juice corner', 'bakery', 'bake',
    'cake', 'cakes', 'pastry', 'ice cream', 'shake', 'milkshake', 'fast food', 'cloud kitchen',
    'snacks', 'nashta', 'breakfast', 'sandwich', 'momos'
  ],
  sweets: [
    'sweet shop', 'sweets', 'mithai', 'halwai', 'namkeen', 'confection', 'gift hamper', 'dry fruit',
    'ladoo', 'barfi', 'peda', 'bakery sweets', 'bengali sweets', 'sweet stall', 'mithai shop',
    'mithai ki dukan', 'sweet ki dukan'
  ],
  fashion: [
    'boutique', 'saree', 'sari', 'garment', 'garments', 'readymade', 'cloth', 'clothes', 'kapda',
    'kapde', 'fashion', 'textile', 'tailor', 'tailoring', 'darzi', 'silai', 'clothing', 'apparel',
    'lehenga', 'kurta', 'suit', 'blouse', 'uniform', 'school uniform', 'shoe', 'shoes', 'footwear',
    'chappal', 'sandal', 'bag', 'bags', 'purse', 'accessories', 'designer', 'embroidery', 'kadhai'
  ],
  jewellery: [
    'jewellery', 'jewelry', 'jeweller', 'gold', 'sona', 'silver', 'chandi', 'diamond', 'heera',
    'ornament', 'watch', 'imitation jewellery', 'artificial jewellery', 'bridal jewellery', 'gems',
    'gemstone', 'ratna', 'kundan', 'polki', 'bangles', 'necklace', 'ring', 'gem stone consultant'
  ],
  'beauty-salon': [
    'salon', 'saloon', 'beauty parlour', 'beauty parlor', 'parlour', 'parlor', 'makeup', 'hair', 'haircut',
    'nail', 'skin', 'facial', 'bridal makeup', 'mehendi', 'mehndi', 'barber', 'grooming',
    'threading', 'waxing', 'salon studio', 'tattoo', 'nail art'
  ],
  'spa-wellness': [
    'spa', 'massage', 'ayurveda', 'ayurvedic', 'wellness', 'yoga', 'meditation', 'naturopathy',
    'steam', 'aroma therapy', 'nutrition', 'diet', 'panchakarma', 'wellness centre', 'wellness center'
  ],
  'gym-fitness': [
    'gym', 'fitness', 'trainer', 'crossfit', 'zumba', 'aerobics', 'sports academy', 'martial arts',
    'karate', 'boxing', 'personal training', 'weight loss', 'gymnasium'
  ],
  doctors: [
    'clinic', 'doctor', 'daktar', 'hospital', 'aspatal', 'dental', 'dentist', 'medical', 'diagnostic',
    'pathology', 'lab', 'blood test', 'scan', 'x-ray', 'physician', 'pediatric', 'child specialist',
    'ortho', 'derma', 'gynae', 'ent', 'eye clinic', 'physiotherapy', 'physio', 'health checkup',
    'ambulance', 'oxygen', 'hearing aid', 'blood bank', 'nursing home', 'maternity', 'ivf',
    'ayurvedic doctor', 'homeopathy doctor', 'vaccination', 'dental clinic', 'dentist', 'physiotherapist',
    'cardiologist', 'dermatologist', 'gynaecologist', 'gynecologist', 'paediatrician', 'pediatrician',
    'orthopaedic', 'orthopedic', 'neurologist', 'eye specialist', 'surgeon', 'medical lab'
  ],
  pharmacy: [
    'pharmacy', 'chemist', 'medical store', 'medicine', 'dawai', 'drug store', 'surgical',
    'medical equipment', 'health supplement', 'ayurvedic store', 'generic medicine', 'medical shop',
    'medicine shop', 'medical dukan', 'medical ki dukan', 'dawai ki dukan', 'dawai shop'
  ],
  'home-services': [
    'plumber', 'plumbing', 'electrician', 'electrical', 'mistri', 'carpenter', 'carpentry', 'badhai',
    'painter', 'painting', 'pest control', 'cleaning', 'house cleaning', 'sofa cleaning',
    'appliance repair', 'ac repair', 'ac service', 'fridge repair', 'washing machine repair',
    'ro repair', 'ro service', 'water purifier', 'handyman', 'home service', 'technician', 'repair',
    'mobile repair', 'laptop repair', 'tv repair', 'gas stove repair', 'geyser repair',
    'inverter repair', 'welding', 'fabrication', 'borewell', 'motor repair', 'on-site service'
  ],
  'interior-design': [
    'interior', 'interior designer', 'interior decorator', 'architect', 'architecture', 'renovation',
    'modular kitchen', 'wardrobe', 'false ceiling', 'home decorator', 'turnkey interior',
    '3d design', 'interior design'
  ],
  'construction-materials': [
    'construction', 'contractor', 'civil contractor', 'thekedar', 'raj mistri', 'cement', 'steel',
    'sariya', 'bricks', 'eent', 'sand', 'reti', 'tiles', 'marble', 'granite', 'hardware',
    'building material', 'paint', 'plywood', 'aluminium', 'glass', 'scaffolding', 'concrete', 'rmc'
  ],
  'real-estate': [
    'real estate', 'property', 'property dealer', 'broker', 'dalal', 'realtor', 'builder',
    'developer', 'flat', 'apartment', 'plot', 'land', 'zameen', 'makan', 'house', 'rent', 'rental',
    'kiraya', 'pg', 'hostel', 'commercial space', 'shop', 'office space', 'site visit'
  ],
  automobile: [
    'car', 'bike', 'bicycle', 'cycle', 'rickshaw', 'motor', 'automobile', 'vehicle', 'garage', 'gadi', 'gaadi', 'tyre', 'tire',
    'puncture', 'showroom', 'scooter', 'motorcycle', 'car wash', 'detailing', 'spare parts',
    'workshop', 'denter', 'denting', 'wheel alignment', 'car repair', 'bike repair', 'two wheeler',
    'cycle repair', 'bicycle repair'
  ],
  electronics: [
    'electronic', 'electronics', 'mobile', 'mobile shop', 'smartphone', 'laptop', 'computer', 'tv',
    'television', 'appliance', 'fridge', 'washing machine', 'ac', 'cooler', 'gadget', 'inverter',
    'camera', 'printer', 'scanner', 'cctv', 'ac dealer', 'audio', 'video', 'speaker', 'mixer',
    'mobile recharge', 'computer sales', 'mobile accessories', 'home appliances'
  ],
  'software-digital': [
    'software', 'software company', 'software services', 'website', 'web design', 'web development',
    'website development', 'website design', 'app development', 'mobile app', 'digital marketing',
    'seo', 'social media', 'it company', 'it services', 'it solutions', 'erp', 'crm', 'cloud',
    'hosting', 'cyber cafe', 'billing software', 'graphic design', 'call center',
    'call centre', 'bpo', 'kpo', 'data entry', 'back office'
  ],
  'b2b-industrial': [
    'wholesale', 'wholesaler', 'supplier', 'distributor', 'manufacturer', 'factory', 'industrial',
    'machinery', 'machine', 'parts', 'spares', 'tools', 'chemical', 'chemicals', 'plastic', 'metal',
    'steel supplier', 'exporter', 'importer', 'raw material', 'bulk', 'trading', 'trading company',
    'mill', 'plant', 'power tools', 'hardware supplier', 'manufacturing', 'dyes', 'solvents',
    'mechanical parts', 'bearings', 'gears', 'fasteners', 'lab equipment', 'laboratory equipment',
    'scientific instruments', 'telecom equipment', 'router', 'paper mill', 'paper products',
    'metals', 'alloys', 'minerals', 'iron ore', 'hand tools', 'machine tools', 'cnc', 'lathe',
    'fabrication', 'welding', 'engineering services', 'leather', 'leather goods', 'product rental',
    'equipment rental', 'rental service', 'rail', 'shipping', 'aviation', 'airline', 'r&d',
    'testing lab', 'research lab', 'media', 'advertising', 'publishing', 'newspaper', 'public relations',
    'packaging machine', 'packaging machinery'
  ],
  'packaging-printing': [
    'packaging', 'packaging box', 'packaging boxes', 'printing', 'printing press', 'printer', 'corrugated', 'box', 'carton', 'label', 'stationery',
    'signage', 'flex', 'flex printing', 'brochure', 'visiting card', 'offset', 'screen printing',
    'digital printing', 'photocopy', 'xerox', 'paper', 'banner', 'hoarding', 't-shirt printing',
    'mug printing', 'printing press'
  ],
  agriculture: [
    'agriculture', 'farmer', 'kisan', 'kheti', 'farming', 'seeds', 'beej', 'fertilizer', 'khad',
    'pesticide', 'tractor', 'irrigation', 'nursery', 'plant', 'plants', 'garden', 'agro',
    'farm equipment', 'dairy farm', 'poultry', 'poultry farm', 'fish farm', 'horticulture',
    'harvesting', 'harvester', 'sprinkler', 'drip irrigation'
  ],
  logistics: [
    'transport', 'transporter', 'logistics', 'courier', 'packers', 'movers', 'packers and movers',
    'cargo', 'shipping', 'taxi', 'cab', 'car rental', 'fleet', 'warehouse', 'delivery service',
    'truck', 'tempo', 'goods transport', 'express delivery', 'freight', 'air cargo', 'sea freight'
  ],
  education: [
    'school', 'academy', 'coaching', 'tuition', 'tuition classes', 'institute', 'college', 'learning',
    'classes', 'tutorial', 'tution', 'spoken english', 'ielts', 'coding class', 'music class', 'dance class',
    'art class', 'play school', 'preschool', 'daycare', 'kindergarten', 'vidyalaya', 'pathshala',
    'university', 'computer classes', 'computer institute', 'driving school', 'stitching classes',
    'tailoring classes', 'exam prep', 'neet', 'jee', 'upsc', 'board exam', 'study centre'
  ],
  'travel-hotel': [
    'travel', 'tourism', 'tour', 'holiday', 'trip', 'visa', 'ticket', 'flight', 'honeymoon',
    'tour package', 'travel agency', 'itinerary', 'travel agent', 'cab booking', 'bus booking',
    'pilgrimage', 'yatra'
  ],
  'wedding-events': [
    'wedding', 'shaadi', 'shadi', 'marriage', 'event', 'decorator', 'decoration', 'tent house',
    'tent', 'caterer', 'catering', 'planner', 'event planner', 'invitation', 'birthday', 'party',
    'anchor', 'dj', 'sound', 'light', 'banquet hall', 'venue', 'mehendi', 'haldi', 'engagement',
    'reception', 'anniversary', 'stage decoration', 'balloon decoration'
  ],
  photography: [
    'photography', 'photographer', 'photo studio', 'videography', 'videographer', 'drone', 'album',
    'cinematic', 'pre wedding', 'pre-wedding', 'product shoot', 'portrait studio',
    'wedding photographer', 'video editing'
  ],
  'professional-services': [
    'chartered accountant', 'ca firm', 'ca', 'accountant', 'accounting', 'tax consultant', 'tax',
    'gst', 'audit', 'lawyer', 'advocate', 'vakil', 'legal', 'consultant', 'consulting',
    'company registration', 'compliance', 'company secretary', 'notary', 'immigration', 'typing',
    'dtp', 'translation', 'hr', 'human resource', 'human resources', 'recruitment agency',
    'staffing agency', 'placement agency', 'job consultancy', 'manpower consultancy',
    'recruitment', 'staffing', 'placement'
  ],
  'finance-insurance': [
    'finance', 'loan', 'insurance', 'insurance agent', 'car insurance', 'bike insurance',
    'life insurance', 'health insurance', 'general insurance', 'mutual fund', 'investment', 'bank',
    'credit', 'stock broker', 'financial advisor', 'wealth', 'chit fund', 'emi', 'credit card',
    'gold loan', 'home loan', 'car loan', 'personal loan'
  ],
  'furniture-decor': [
    'furniture', 'sofa', 'bed', 'mattress', 'home decor', 'curtain', 'carpet', 'lighting', 'decor',
    'handicraft', 'handicrafts', 'handmade', 'pottery', 'painting', 'artisan', 'wood work',
    'wall painting', 'mirror', 'photo frame', 'clock', 'showpiece', 'jute', 'cane', 'bamboo',
    'wooden furniture', 'office furniture'
  ],
  'laundry-cleaning': [
    'laundry', 'dry clean', 'dry cleaning', 'washing', 'ironing', 'dhobi', 'cleaning', 'cleaning service',
    'home cleaning', 'house cleaning', 'office cleaning', 'housekeeping', 'sanitization', 'deep clean',
    'laundry service', 'steam ironing', 'carpet cleaning', 'water tank cleaning', 'sofa shampoo',
    'sofa cleaning'
  ],
  pets: [
    'pet', 'pets', 'pet shop', 'dog', 'cat', 'veterinary', 'vet', 'veterinarian', 'pet clinic',
    'pet grooming', 'dog grooming', 'cat grooming', 'aquarium', 'pet food', 'bird shop',
    'pet accessories'
  ],
  'books-sports': [
    'book store', 'book shop', 'books', 'stationery', 'stationery shop', 'sports', 'sports shop',
    'sports equipment', 'toy', 'toys', 'toy shop', 'music instrument', 'musical instruments',
    'hobby'
  ],
  'security-manpower': [
    'security', 'security guard', 'guards', 'manpower', 'men power', 'man power', 'menpower',
    'manpower supply', 'man power supply', 'men power supply', 'menpower supply',
    'manpower agency', 'manpower services', 'manpower contractor', 'manpower supplier',
    'staffing', 'staffing agency', 'staff supply', 'worker supply', 'workers supply',
    'employee supply', 'workforce', 'workforce supply', 'labour supply', 'labor supply',
    'labour contractor', 'labor contractor', 'contract labour', 'contract labor',
    'recruitment', 'placement', 'placement agency', 'facility management', 'housekeeping agency',
    'security agency', 'bouncer', 'bouncers', 'watchman', 'security services'
  ],
  'ngo-social': [
    'ngo', 'trust', 'foundation', 'charity', 'social', 'welfare', 'religious', 'temple', 'mandir',
    'church', 'mosque', 'masjid', 'gurudwara', 'community', 'ashram', 'club', 'society',
    'ngo registration'
  ],
  'hotel-stay': [
    'hotel', 'hotels', 'resort', 'guest house', 'guesthouse', 'homestay', 'lodge', 'rooms', 'stay',
    'accommodation', 'dharamshala', 'service apartment', 'banquet', 'banquet hall', 'wedding venue',
    'convention', 'lodge rooms'
  ],
  'solar-energy': [
    'solar', 'solar panel', 'solar panels', 'rooftop solar', 'solar installation', 'inverter',
    'battery', 'renewable energy', 'ev charger', 'solar water heater', 'net metering', 'solar company',
    'ups', 'battery shop', 'power backup'
  ],
  'florist-gifts': [
    'florist', 'flower shop', 'flowers', 'phool', 'bouquet', 'flower decoration', 'wedding flowers',
    'gift', 'gift shop', 'gift store', 'gifts', 'gift hamper', 'gift hampers', 'hampers', 'balloons',
    'gift items'
  ]
}

// High-confidence service words that should beat a product word mentioned in
// the same brief ("car and bike insurance" is an insurance business, not a
// garage; "car loan" is finance, not an automobile showroom).
const REQUIREMENT_STRONG_SIGNALS: Record<string, RegExp> = {
  grocery: /\b(kirana|grocery|groceries|supermarket|provision store|general store|ration shop|sabzi|daily needs)\b/i,
  restaurant: /\b(restaurant|restro|dhaba|biryani|dining|dine|eatery|thali|tiffin|food court|north indian|south indian|chinese food)\b/i,
  'cafe-bakery': /\b(cafe|coffee shop|bakery|bakehouse|pastry|ice cream parlour|ice cream parlor|juice corner|tea stall)\b/i,
  sweets: /\b(sweet shop|mithai|halwai|namkeen shop|confectionery)\b/i,
  fashion: /\b(boutique|saree|sari|sarees|garments?|tailor|tailoring|darzi|silai|fashion|textile|lehenga|kurta|readymade|clothes|kapda|kapde|uniform|footwear)\b/i,
  jewellery: /\b(jewellery|jewelry|jeweller|gold shop|silver shop|gold jewellery|silver jewellery|ornament|kundan|polki|bangles|diamond ring)\b/i,
  'beauty-salon': /\b(salon|saloon|beauty parlour|beauty parlor|parlour|parlor|makeup|bridal makeup|mehendi|mehndi|barber)\b/i,
  'spa-wellness': /\b(spa|massage|yoga|wellness|ayurveda|ayurvedic|panchakarma)\b/i,
  'gym-fitness': /\b(gym|fitness|workout|crossfit|zumba|personal training|weight loss)\b/i,
  doctors: /\b(clinic|doctor|dental|dentist|hospital|physician|physio|physiotherapist|cardiologist|dermatologist|gynaecologist|gynecologist|paediatrician|pediatrician|orthopaedic|orthopedic|neurologist|eye specialist|surgeon)\b/i,
  pharmacy: /\b(pharmacy|chemist|medical store|medical shop|medical dukan|medical ki dukan|dawai|dawai shop|medicine shop|drug store)\b/i,
  'home-services': /\b(plumber|plumbing|electrician|carpenter|painter|painting|welding|borewell|pest control|ac repair|ac service|fridge repair|washing machine repair|ro service|ro repair|water purifier|mobile repair|laptop repair|tv repair|watch repair|shoe repair|umbrella repair|home service|handyman|repair service|technician)\b/i,
  'interior-design': /\b(interior designer|interior decorator|interior design|architect|architecture|modular kitchen)\b/i,
  'construction-materials': /\b(construction|contractor|cement|steel|sariya|bricks|building material|hardware|plywood|thekedar)\b/i,
  'real-estate': /\b(real estate|property dealer|property broker|property|flat|apartment|plot|rental property|house rent|shop rent|home rental|flat rent|broker|dalal|site visit)\b/i,
  automobile: /\b(car showroom|car dealer|car repair|car service|car wash|garage|automobile|vehicle|tyre|tire|puncture|denting|wheel alignment|bike showroom|bike service|bike repair|two[\s-]?wheeler|motorcycle|scooter|bicycle|cycles?|rickshaw)\b/i,
  electronics: /\b(electronics|mobile shop|smartphone|laptop shop|computer shop|appliance|television|home theatre|gadget)\b/i,
  'finance-insurance': /\b(insurance|loan|mutual fund|stock broker|credit card|chit fund|finance|emi)\b/i,
  'professional-services': /\b(gst|tax filing|income tax|itr|audit|accounting|bookkeeping|lawyer|advocate|vakil|legal|compliance|company registration|chartered accountant|ca firm|human resources?|hr consultancy|recruitment agency|staffing agency|placement agency|job consultancy)\b/i,
  logistics: /\b(courier|transport|logistics|packers|movers|cargo|shipping|taxi|cab|car rental|bike rental|truck|freight|warehouse)\b/i,
  photography: /\b(photographer|photography|videographer|videography|photo studio|video editing)\b/i,
  'travel-hotel': /\b(travel|tour operator|tour package|holiday|visa|ticket|flight|honeymoon|yatra|pilgrimage|itinerary)\b/i,
  'hotel-stay': /\b(hotel|resort|homestay|guest house|lodge|accommodation|rooms|stay)\b/i,
  education: /\b(coaching|tuition|tution|classes|school|college|academy|institute|training|education|driving school|study centre|study center)\b/i,
  'wedding-events': /\b(wedding|shaadi|shadi|marriage|event planner|tent house|decoration|banquet|dj|anchor)\b/i,
  agriculture: /\b(agriculture|farming|farmer|kisan|kheti|dairy farm|poultry farm|fish farm|seeds|fertilizer|tractor|nursery|horticulture)\b/i,
  'packaging-printing': /\b(printing|printing press|packaging|photocopy|xerox|flex|banner|carton|label)\b/i,
  'security-manpower': /\b(security|guards?|watchman|bouncers?|men[\s-]?power|man[\s-]?power|menpower|manpower|staffing|recruitment|placement|facility management|housekeeping agency|workforce|(?:labour|labor)\s*(?:supply|contractor|contract)|(?:staff|worker|workers|employee)\s*supply)\b/i,
  'laundry-cleaning': /\b(laundry|dry clean|dry cleaning|dhobi|ironing|housekeeping|deep clean|sanitization|home cleaning|house cleaning|office cleaning|sofa cleaning)\b/i,
  'software-digital': /\b(software|software company|it company|it services|app development|mobile app development|web development company|website development company|website design company|digital marketing agency|digital marketing company|seo services|erp|crm|call center|call centre|bpo|kpo)\b/i,
  'solar-energy': /\b(solar|inverter|battery|power backup|renewable energy)\b/i,
  'florist-gifts': /\b(florist|flower|flowers|bouquet|gift hamper|balloons|phool)\b/i,
  'books-sports': /\b(book store|book shop|books shop|stationery shop|stationery store|sports shop|sports store|sports goods|sports equipment|cricket bat|football|badminton|toy shop|toys shop)\b/i,
  pets: /\b(pet|pets|veterinary|vet|dog grooming|cat grooming|aquarium)\b/i
}

// Every requirement mentions "website" or "site"; those words must never make
// the brief look like an IT/software business on their own.
const IGNORED_REQUIREMENT_KEYWORDS = new Set([
  'website', 'site', 'web', 'online', 'app', 'digital', 'service', 'services',
  'business', 'company', 'shop', 'store', 'india', 'indian', 'local'
])

function requirementArchetypeScore(archetype: Archetype, requirement: string): number {
  if (!requirement) return 0
  const keywords = new Set([
    ...archetype.keywords,
    ...playbookKeywords(archetype.id),
    ...(REQUIREMENT_ARCHETYPE_KEYWORDS[archetype.id] || [])
  ])
  let score = 0
  for (const keyword of keywords) {
    const k = keyword.toLowerCase()
    if (!k || IGNORED_REQUIREMENT_KEYWORDS.has(k)) continue
    if (keywordHit(requirement, k)) score += k.includes(' ') ? 8 : 5
  }
  const strong = REQUIREMENT_STRONG_SIGNALS[archetype.id]
  if (strong) {
    const strongMatch = strong.exec(requirement)
    if (strongMatch) {
      score += 16
      // The trade written first in the brief is usually its main subject
      // ("mithai ki dukan aur gift hamper" is a sweet shop, not a gift shop;
      // "software company for dental clinic websites" is a software business).
      if (strongMatch.index === 0) score += 8
    }
  }
  return score
}

export interface RequirementArchetypeMatch {
  id: string
  label: string
  category: string
  score: number
}

/**
 * Recognises the business type from a free-form requirement brief alone.
 * Used by the wizard and the inbuilt AI content writer so grocery (the default
 * category) never leaks into a clinic, boutique, CA firm or any other trade.
 */
export function detectRequirementArchetype(requirement: string | null | undefined): RequirementArchetypeMatch | null {
  const text = String(requirement || '').toLowerCase().trim()
  if (!text) return null
  let best: RequirementArchetypeMatch | null = null
  for (const archetype of ARCHETYPES) {
    if (archetype.id === 'other') continue
    const score = requirementArchetypeScore(archetype, text)
    if (score >= 5 && (!best || score > best.score)) {
      best = { id: archetype.id, label: archetype.label, category: archetype.category, score }
    }
  }
  return best
}

function isDirectoryOnlyCategory(category: string): boolean {
  const info = categoryInfo(category)
  return !!info && info.group !== 'quickfind'
}

const FAMILY_REASON: Record<DesignFamily, string> = {
  'luxury-editorial': 'an editorial serif layout builds trust and a premium feel',
  'modern-dark': 'a high-contrast dark layout feels technical and confident',
  'minimal-contemporary': 'a clean grid makes services and pricing easy to scan',
  'organic-lifestyle': 'warm natural tones suit a care-led, handcrafted brand',
  'bold-creative': 'bold colour and type give the brand visible energy'
}

function text(input: DirectorInput): string {
  return [
    input.name,
    input.subcategory,
    input.tags,
    input.description
  ]
    .map((value) => String(value || '').toLowerCase())
    .join(' ')
}

// Keyword patterns are built once: the director scores every archetype on each
// keystroke in the wizard, so recompiling regexes there would be wasteful.
const KEYWORD_PATTERNS = new Map<string, RegExp>()

/**
 * Whole-word match so "carpenter" never counts as "car" and "scarlet" never
 * counts as "car". A trailing "s"/"es" is allowed so "tailors" matches
 * "tailor"; multi-word phrases fall back to a plain substring test.
 */
function keywordHit(haystack: string, keyword: string): boolean {
  if (!haystack || !keyword) return false
  if (keyword.includes(' ')) return haystack.includes(keyword)
  let pattern = KEYWORD_PATTERNS.get(keyword)
  if (!pattern) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    pattern = new RegExp(`(^|[^a-z0-9])${escaped}(s|es)?([^a-z0-9]|$)`, 'i')
    KEYWORD_PATTERNS.set(keyword, pattern)
  }
  return pattern.test(haystack)
}

function scoreArchetype(archetype: Archetype, input: DirectorInput): number {
  const directoryMode = isDirectoryOnlyCategory(String(input.category || '').trim())
  const rawKeywords = [
    ...archetype.keywords,
    ...playbookKeywords(archetype.id),
    ...(directoryMode ? DIRECTORY_ARCHETYPE_KEYWORDS[archetype.id] || [] : [])
  ]
  const keywords = directoryMode ? Array.from(new Set(rawKeywords)) : rawKeywords
  if (keywords.length === 0) return 0
  const name = String(input.name || '').toLowerCase()
  const subcategory = String(input.subcategory || '').toLowerCase()
  const tags = String(input.tags || '').toLowerCase()
  const description = String(input.description || '').toLowerCase()
  const requirement = String(input.requirement || '').toLowerCase()
  const category = String(input.category || '').trim().toLowerCase()

  let score = 0
  for (const keyword of keywords) {
    if (keywordHit(name, keyword)) score += 5
    if (keywordHit(subcategory, keyword)) score += directoryMode ? 5 : 4
    if (keywordHit(tags, keyword)) score += 2
    if (keywordHit(description, keyword)) score += 1
  }
  // The provider's free-form requirement is the clearest signal of the trade.
  // It is scored against the wider Indian-business vocabulary above and wins
  // over the wizard's default "Grocery & Essentials" category.
  if (requirement) {
    score += requirementArchetypeScore(archetype, requirement)
  }
  // For the newly added directories the selected category is a strong signal
  // of the right website, so score it alongside the subcategory (once per
  // archetype, so overlapping phrases never double-count). A specific
  // subcategory keyword can still override the category's default website.
  if (directoryMode && category) {
    if (keywords.some((keyword) => keywordHit(category, keyword))) score += 2
    if (directoryFallbackArchetype(category) === archetype.id) score += 2
  }
  // Category affinity breaks ties (e.g. "Gold Gym" in Health & Wellness), but
  // never lets a generic "Other" bucket pick a trade on its own.
  if (category && category !== 'other' && archetype.category.toLowerCase() === category) {
    score += 1
  }
  return score
}

function offeringKeywords(o: DirectorOffering): string[] {
  return String(o.name || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 4)
}

/**
 * Surfaces the sample catalogue that fits the provider's own words: first the
 * core four items, plus playbook extras whose keywords appear in the name,
 * subcategory, tags or description. The full pool stays deterministic; the
 * top six are returned (matches found first, then the trade's core items).
 */
function pickOfferings(archetype: Archetype, input: DirectorInput): DirectorOffering[] {
  const playbook = playbookFor(archetype.id)
  const core = archetype.offerings.map((item) => ({ item, keywords: offeringKeywords(item) }))
  const extras = (playbook?.extras || []).map((item) => ({
    item: { name: item.name, price: item.price, details: item.details, emoji: item.emoji },
    keywords: item.keywords
  }))
  const pool = [...core, ...extras]
  const haystack = [input.name, input.subcategory, input.tags, input.description, input.category, input.requirement]
    .map((value) => String(value || '').toLowerCase())
    .join(' ')
  const ranked = pool
    .map((entry, index) => {
      const hits = entry.keywords.reduce((sum, word) => sum + (keywordHit(haystack, word) ? (word.includes(' ') ? 2 : 1) : 0), 0)
      return { entry, index, hits }
    })
    .sort((a, b) => b.hits - a.hits || a.index - b.index)
  return ranked.slice(0, 6).map((row) => row.entry.item)
}

function fillFamilies(families: DesignFamily[]): DesignFamily[] {
  const out = families.filter((family, index) => families.indexOf(family) === index)
  for (const family of FAMILIES.trust) {
    if (!out.includes(family)) out.push(family)
  }
  return out.slice(0, 5)
}

/** Builds the deterministic AI-style direction for a business. */
export function directBusinessWebsite(input: DirectorInput): BusinessDirection {
  let best: Archetype | null = null
  let bestScore = 0

  for (const archetype of ARCHETYPES) {
    const score = scoreArchetype(archetype, input)
    if (score > bestScore) {
      best = archetype
      bestScore = score
    }
  }

  const category = String(input.category || '').trim()
  if (!best) {
    const fallbackId =
      CATEGORY_FALLBACK[category] ||
      Object.entries(CATEGORY_FALLBACK).find(([key]) => key.toLowerCase() === category.toLowerCase())?.[1] ||
      directoryFallbackArchetype(category)
    best = BY_ID.get(fallbackId) || BY_ID.get('other') || ARCHETYPES[0]
  }

  const archetype = best
  const families = fillFamilies(archetype.families)
  const topFamily = families[0] || 'minimal-contemporary'
  const label = archetype.label
  const name = String(input.name || '').trim()
  const city = String(input.city || '').trim()

  const confidence = bestScore >= 12 ? 0.94 : bestScore >= 5 ? 0.82 : bestScore > 0 ? 0.68 : 0.48
  const matchLine = bestScore > 0
    ? `${name || 'This business'} matches the ${label.toLowerCase()} pattern.`
    : `No exact trade keyword was found, so the ${label.toLowerCase()} profile is the safest starting point.`
  const familyReason = FAMILY_REASON[topFamily]
  const playbook = playbookFor(archetype.id)
  const highlights = playbook?.highlights || []
  const process = playbook?.process || []
  const faq = playbook?.faq || []
  const announcement = playbook?.announcement || ''
  const offerings = pickOfferings(archetype, input)
  const reasonSentence = `${familyReason.charAt(0).toUpperCase()}${familyReason.slice(1)}`
  const blocks = [
    highlights.length ? `${highlights.length} trust points` : '',
    process.length ? `${process.length} process steps` : '',
    faq.length ? `${faq.length} trade FAQs` : ''
  ].filter(Boolean)
  const reason = `${matchLine} ${reasonSentence}${city ? ` for customers in ${city}` : ''}.${blocks.length ? ` Includes ${offerings.length} tailored offerings with ${blocks.join(', ')}.` : ''} All 61 premium templates stay available, best match first.`

  return {
    archetypeId: archetype.id,
    label,
    confidence,
    reason,
    family: topFamily,
    families,
    themeColor: archetype.themeColor,
    fontChoice: archetype.fontChoice,
    layoutStyle: archetype.layoutStyle,
    content: {
      rule: archetype.rule,
      cta: archetype.cta,
      offeringNoun: archetype.offeringNoun,
      serviceBusiness: archetype.serviceBusiness,
      announcement,
      highlights,
      process,
      faq,
      kindLabel: archetype.label
    },
    offerings,
    heroCategory: archetype.category,
    announcement,
    highlights,
    process,
    faq
  }
}

/** Exposed for tests and for a future "all trades" picker. */
export const BUSINESS_ARCHETYPES = ARCHETYPES.map((archetype) => ({
  id: archetype.id,
  label: archetype.label,
  category: archetype.category,
  families: archetype.families
}))

export function archetypeById(id: string): Archetype | undefined {
  return BY_ID.get(id)
}

/**
 * Everything the director knows about a trade: core keywords, playbook
 * keywords and the wider English/Hinglish requirement vocabulary. The big
 * business database uses this to match free-form names and briefs.
 */
export function archetypeKeywords(id: string): string[] {
  const archetype = BY_ID.get(id)
  if (!archetype) return []
  return Array.from(new Set([
    ...archetype.keywords,
    ...playbookKeywords(id),
    ...(REQUIREMENT_ARCHETYPE_KEYWORDS[id] || [])
  ]))
}
