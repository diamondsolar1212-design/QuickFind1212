// Big offline business database for the built-in AI.
//
// It combines three layers so every kind of Indian business is recognised and
// gets grounded, trade-specific suggestions without any external AI key:
//   1. A curated directory of common Indian business types with English,
//      Hinglish and common-typo keywords, tags and offering phrases.
//   2. The 38 trade archetypes (with their playbooks and requirement
//      vocabularies) from the rule-based Design Director.
//   3. The complete 86-category / 2,400+ subcategory marketplace taxonomy.
//
// Everything is deterministic and cached, so typing in the wizard stays fast.

import {
  MARKETPLACE_CATEGORIES,
  categoryInfo
} from './marketplace-taxonomy'
import {
  BUSINESS_ARCHETYPES,
  detectRequirementArchetype,
  directBusinessWebsite
} from './site-engine/ai-director'

export interface BusinessTypeRecord {
  id: string
  /** Human-friendly business type, e.g. "Dental Clinic & Dentist". */
  label: string
  /** Marketplace top-level category. */
  category: string
  /** Default subcategory from the taxonomy/style list. */
  subcategory: string
  /** Design Director archetype id. */
  archetype: string
  /** English, Hinglish and common-typo phrases that identify this business. */
  keywords: string[]
  /** Customer-facing tags/keywords for the listing. */
  tags: string[]
  /** Short offers/services used in descriptions and AI copy. */
  offerings: string[]
}

// Curated layer: 111 common Indian business types across retail, services,
// food, health, education, B2B and professional trades. Keywords
// intentionally include Hinglish and frequent misspellings so a provider can
// type naturally and still get the right category, copy and template.
export const CURATED_BUSINESS_TYPES: BusinessTypeRecord[] = [
  // ── Grocery & Essentials ──────────────────────────────────────────────
  {
    id: 'kirana',
    label: 'Kirana & General Store',
    category: 'Grocery & Essentials',
    subcategory: 'Kirana Store',
    archetype: 'grocery',
    keywords: ['kirana', 'kiryana', 'krayana', 'grocery', 'groceries', 'grosary', 'general store', 'provision store', 'daily needs', 'ration shop', 'mini mart', 'super mart', 'supermarket', 'super market'],
    tags: ['grocery', 'daily essentials', 'home delivery', 'staples', 'kirana', 'local store'],
    offerings: ['daily groceries', 'household staples', 'packaged food', 'home delivery']
  },
  {
    id: 'dairy',
    label: 'Dairy & Milk Booth',
    category: 'Grocery & Essentials',
    subcategory: 'Dairy & Frozen',
    archetype: 'grocery',
    keywords: ['dairy', 'milk booth', 'milk shop', 'doodh', 'paneer', 'curd', 'ghee', 'dairy products'],
    tags: ['dairy', 'fresh milk', 'paneer', 'curd', 'ghee'],
    offerings: ['fresh milk', 'paneer and curd', 'ghee', 'dairy products']
  },
  {
    id: 'fruits-vegetables',
    label: 'Fruits & Vegetables Shop',
    category: 'Grocery & Essentials',
    subcategory: 'Fresh Produce',
    archetype: 'grocery',
    keywords: ['fruit shop', 'fruits shop', 'vegetable shop', 'vegetables shop', 'sabzi', 'sabziwala', 'phal', 'fresh produce', 'vegetable vendor'],
    tags: ['fresh produce', 'fruits', 'vegetables', 'sabzi', 'home delivery'],
    offerings: ['fresh fruits', 'seasonal vegetables', 'salads and cut vegetables', 'local delivery']
  },
  {
    id: 'wholesale-grocery',
    label: 'Grocery Wholesaler & Distributor',
    category: 'Grocery & Essentials',
    subcategory: 'Wholesale Grocery',
    archetype: 'grocery',
    keywords: ['grocery wholesaler', 'grocery wholesale', 'ration wholesaler', 'staple wholesaler', 'food grain supplier'],
    tags: ['wholesale grocery', 'bulk supply', 'staples', 'distributor'],
    offerings: ['bulk staples', 'wholesale grocery packs', 'monthly ration supply']
  },
  {
    id: 'flour-mill',
    label: 'Flour Mill & Atta Chakki',
    category: 'Grocery & Essentials',
    subcategory: 'Packaged Staples',
    archetype: 'grocery',
    keywords: ['flour mill', 'atta chakki', 'chakki', 'wheat grinding', 'masala grinding'],
    tags: ['flour mill', 'atta chakki', 'fresh atta', 'wheat grinding'],
    offerings: ['fresh ground atta', 'grain grinding', 'masala grinding']
  },

  // ── Restaurants ───────────────────────────────────────────────────────
  {
    id: 'restaurant',
    label: 'Restaurant & Dhaba',
    category: 'Restaurants',
    subcategory: 'Family Restaurant',
    archetype: 'restaurant',
    keywords: ['restaurant', 'restro', 'restorent', 'dhaba', 'dhabha', 'family restaurant', 'veg restaurant', 'pure veg', 'multi cuisine', 'multicuisine', 'dining', 'dine in', 'eatery', 'bhojnalaya', 'seafood kitchen', 'seafood restaurant', 'kitchen'],
    tags: ['restaurant', 'dine-in', 'takeaway', 'home delivery', 'party orders', 'fresh food'],
    offerings: ['dine-in meals', 'takeaway parcels', 'party orders', 'home delivery']
  },
  {
    id: 'biryani',
    label: 'Biryani & Mughlai Kitchen',
    category: 'Restaurants',
    subcategory: 'Mughlai',
    archetype: 'restaurant',
    keywords: ['biryani', 'biryani house', 'biryani shop', 'mughlai', 'kebab', 'tandoori', 'mandi'],
    tags: ['biryani', 'mughlai', 'kebabs', 'takeaway', 'home delivery'],
    offerings: ['dum biryani', 'kebabs and tandoori', 'family packs', 'home delivery']
  },
  {
    id: 'tiffin',
    label: 'Tiffin & Home Food Service',
    category: 'Restaurants',
    subcategory: 'Tiffin Service',
    archetype: 'restaurant',
    keywords: ['tiffin', 'tiffin service', 'tiffin centre', 'khana', 'mess', 'canteen', 'home food', 'ghar ka khana', 'catering', 'caterer'],
    tags: ['tiffin service', 'home food', 'monthly tiffin', 'fresh meals', 'delivery'],
    offerings: ['daily tiffin', 'monthly meal plans', 'home-style meals', 'party catering']
  },
  {
    id: 'south-indian',
    label: 'South Indian Food Corner',
    category: 'Restaurants',
    subcategory: 'South Indian',
    archetype: 'restaurant',
    keywords: ['south indian', 'dosa', 'idli', 'vada', 'udupi', 'south indian restaurant'],
    tags: ['south indian', 'dosa', 'idli', 'veg food', 'breakfast'],
    offerings: ['dosa and idli', 'filter coffee', 'south indian thali', 'takeaway']
  },
  {
    id: 'fast-food',
    label: 'Fast Food & Chinese Corner',
    category: 'Restaurants',
    subcategory: 'Chinese',
    archetype: 'restaurant',
    keywords: ['fast food', 'chinese', 'chowmein', 'momos', 'burger', 'pizza', 'shawarma', 'rolls', 'chaat', 'street food', 'pani puri'],
    tags: ['fast food', 'chinese', 'snacks', 'takeaway', 'home delivery'],
    offerings: ['burgers and rolls', 'chinese snacks', 'chaat and street food', 'quick takeaway']
  },

  // ── Food & Sweets ─────────────────────────────────────────────────────
  {
    id: 'mithai',
    label: 'Mithai & Sweet Shop',
    category: 'Food & Sweets',
    subcategory: 'Mithai Shop',
    archetype: 'sweets',
    keywords: ['mithai', 'mithai shop', 'sweet shop', 'sweets shop', 'halwai', 'halwai shop', 'confectionery', 'mishtan', 'laddu', 'barfi'],
    tags: ['mithai', 'sweets', 'freshly made', 'gift box', 'festive orders'],
    offerings: ['fresh mithai', 'namkeen and snacks', 'gift boxes', 'festive orders']
  },
  {
    id: 'bakery',
    label: 'Bakery & Cake Shop',
    category: 'Food & Sweets',
    subcategory: 'Bakery',
    archetype: 'cafe-bakery',
    keywords: ['bakery', 'bakehouse', 'cake shop', 'cake', 'cakes', 'pastry', 'cupcake', 'birthday cake', 'eggless cake'],
    tags: ['bakery', 'cakes', 'pastries', 'custom cakes', 'freshly baked'],
    offerings: ['fresh bread and puffs', 'custom cakes', 'pastries and desserts', 'party orders']
  },
  {
    id: 'namkeen',
    label: 'Namkeen & Snacks Shop',
    category: 'Food & Sweets',
    subcategory: 'Namkeen',
    archetype: 'sweets',
    keywords: ['namkeen', 'namkeen shop', 'snack shop', 'farsan', 'mixture', 'papad', 'pickle', 'achar'],
    tags: ['namkeen', 'snacks', 'farsan', 'papad', 'pickle'],
    offerings: ['fresh namkeen', 'farsan and mixture', 'papad and pickle', 'festive packs']
  },

  // ── Food & Beverages ──────────────────────────────────────────────────
  {
    id: 'cafe',
    label: 'Cafe & Coffee Shop',
    category: 'Food & Beverages',
    subcategory: 'Cafe',
    archetype: 'cafe-bakery',
    keywords: ['cafe', 'coffee shop', 'coffee house', 'espresso', 'tea and coffee', 'coffee cafe'],
    tags: ['cafe', 'coffee', 'tea', 'snacks', 'takeaway'],
    offerings: ['fresh coffee and tea', 'snacks and sandwiches', 'desserts', 'takeaway']
  },
  {
    id: 'tea-juice',
    label: 'Tea Stall & Juice Corner',
    category: 'Food & Beverages',
    subcategory: 'Juice Bar',
    archetype: 'cafe-bakery',
    keywords: ['tea stall', 'chai', 'chai tapri', 'tea shop', 'tea corner', 'juice bar', 'juice corner', 'shake shop', 'milkshake'],
    tags: ['tea', 'coffee', 'fresh juice', 'milkshakes', 'snacks'],
    offerings: ['tea and coffee', 'fresh juices', 'milkshakes', 'quick snacks']
  },
  {
    id: 'cloud-kitchen',
    label: 'Cloud Kitchen & Takeaway',
    category: 'Food & Beverages',
    subcategory: 'Cloud Kitchen',
    archetype: 'cafe-bakery',
    keywords: ['cloud kitchen', 'delivery kitchen', 'takeaway', 'take away', 'online kitchen', 'ghar se khana'],
    tags: ['cloud kitchen', 'takeaway', 'home delivery', 'fresh food', 'online orders'],
    offerings: ['online delivery', 'takeaway meals', 'combo meals', 'party trays']
  },

  // ── Textiles & Apparel ────────────────────────────────────────────────
  {
    id: 'boutique',
    label: 'Boutique & Custom Tailoring',
    category: 'Textiles & Apparel',
    subcategory: 'Boutique',
    archetype: 'fashion',
    keywords: ['boutique', 'boutiqe', 'designer wear', 'ladies tailor', 'custom tailoring', 'tailoring', 'tailor', 'darzi', 'silai', 'alteration'],
    tags: ['boutique', 'custom tailoring', 'designer outfits', 'alteration', 'made to order'],
    offerings: ['custom tailoring', 'designer outfits', 'alteration and fitting', 'occasion wear']
  },
  {
    id: 'saree',
    label: 'Saree & Ethnic Wear Store',
    category: 'Textiles & Apparel',
    subcategory: 'Sarees',
    archetype: 'fashion',
    keywords: ['saree shop', 'sari shop', 'sarees', 'sari', 'silk saree', 'handloom', 'lehenga shop', 'bridal wear'],
    tags: ['saree', 'ethnic wear', 'handloom', 'bridal', 'lehenga'],
    offerings: ['silk and cotton sarees', 'lehenga and bridal wear', 'dupattas and blouses', 'custom fitting']
  },
  {
    id: 'menswear',
    label: "Men's Wear Store",
    category: 'Textiles & Apparel',
    subcategory: "Men's Wear",
    archetype: 'fashion',
    keywords: ['mens wear', "men's wear", 'menswear', 'kurta shop', 'shirt shop', 'trouser shop'],
    tags: ['mens wear', 'shirts', 'trousers', 'kurtas', 'ready to wear'],
    offerings: ['shirts and trousers', 'kurtas and ethnic wear', 'formal and casual wear', 'alteration']
  },
  {
    id: 'kidswear',
    label: 'Kids Wear Store',
    category: 'Textiles & Apparel',
    subcategory: 'Kids Wear',
    archetype: 'fashion',
    keywords: ['kids wear', 'kids shop', 'children wear', 'baby clothes', 'boys wear', 'girls wear'],
    tags: ['kids wear', 'children clothing', 'baby clothes', 'school wear', 'daily wear'],
    offerings: ['kids clothing', 'school and party wear', 'newborn essentials', 'gift sets']
  },
  {
    id: 'fabric',
    label: 'Fabric & Cloth Store',
    category: 'Textiles & Apparel',
    subcategory: 'Fabric Store',
    archetype: 'fashion',
    keywords: ['fabric', 'fabric shop', 'cloth merchant', 'textile shop', 'yarn', 'handloom store'],
    tags: ['fabric', 'cloth store', 'textile', 'handloom', 'wholesale'],
    offerings: ['cotton and silk fabrics', 'handloom cloth', 'dress material', 'bulk supply']
  },
  {
    id: 'uniform',
    label: 'Uniform Supplier & Stitching',
    category: 'Textiles & Apparel',
    subcategory: 'Uniforms',
    archetype: 'fashion',
    keywords: ['uniform', 'uniform supplier', 'school uniform', 'industrial uniform', 'security uniform'],
    tags: ['uniforms', 'school uniform', 'industrial uniforms', 'bulk orders', 'stitching'],
    offerings: ['school uniforms', 'industrial and security uniforms', 'custom stitching', 'bulk supply']
  },
  {
    id: 'footwear-accessories',
    label: 'Footwear & Fashion Accessories',
    category: 'Fashion Accessories & Gear',
    subcategory: 'Shoes, Slipper & Sandals',
    archetype: 'fashion',
    keywords: ['footwear', 'shoe shop', 'shoes', 'slippers', 'sandals', 'chappal', 'accessories shop', 'bags belts'],
    tags: ['footwear', 'shoes', 'slippers', 'bags', 'fashion accessories'],
    offerings: ['shoes and sandals', 'slippers and casual wear', 'bags and belts', 'new arrivals']
  },

  // ── Beauty & Personal Care ────────────────────────────────────────────
  {
    id: 'beauty-salon',
    label: 'Beauty Salon & Parlour',
    category: 'Beauty & Personal Care',
    subcategory: 'Salon',
    archetype: 'beauty-salon',
    keywords: ['salon', 'saloon', 'sallon', 'beauty parlour', 'beauty parlor', 'parlour', 'parlor', 'unisex salon', 'family salon', 'hair cutting', 'hair studio', 'grooming'],
    tags: ['salon', 'hair cut', 'facial', 'makeup', 'grooming', 'appointment'],
    offerings: ['hair cutting and styling', 'facial and skin care', 'waxing and threading', 'bridal makeup']
  },
  {
    id: 'barber',
    label: "Barber Shop & Men's Grooming",
    category: 'Beauty & Personal Care',
    subcategory: 'Hair Studio',
    archetype: 'beauty-salon',
    keywords: ['barber', 'barber shop', 'naai', 'hairdresser', 'mens salon', 'hair cut shop'],
    tags: ['barber', 'hair cut', 'beard trim', 'mens grooming', 'hair colour'],
    offerings: ['hair cutting', 'beard trimming', 'hair colour', 'facial and grooming']
  },
  {
    id: 'makeup-studio',
    label: 'Makeup Studio & Bridal Makeup',
    category: 'Beauty & Personal Care',
    subcategory: 'Makeup Studio',
    archetype: 'beauty-salon',
    keywords: ['makeup studio', 'makeup artist', 'bridal makeup', 'party makeup', 'mehendi', 'mehndi', 'hd makeup'],
    tags: ['makeup', 'bridal makeup', 'party makeup', 'mehendi', 'appointment'],
    offerings: ['bridal makeup', 'party makeup', 'mehendi designs', 'hair styling']
  },
  {
    id: 'skin-nail',
    label: 'Skin & Nail Studio',
    category: 'Beauty & Personal Care',
    subcategory: 'Nail Studio',
    archetype: 'beauty-salon',
    keywords: ['nail studio', 'nail art', 'skin clinic', 'skin care clinic', 'facial studio', 'beauty clinic'],
    tags: ['nail art', 'skin care', 'facial', 'beauty', 'appointment'],
    offerings: ['nail extensions and art', 'facials and clean-ups', 'skin treatments', 'grooming']
  },

  // ── Health & Wellness ─────────────────────────────────────────────────
  {
    id: 'gym',
    label: 'Gym & Fitness Studio',
    category: 'Health & Wellness',
    subcategory: 'Gym & Fitness',
    archetype: 'gym-fitness',
    keywords: ['gym', 'jim', 'fitness studio', 'fitness centre', 'fitness center', 'crossfit', 'workout', 'bodybuilding', 'zumba', 'aerobics'],
    tags: ['gym', 'fitness', 'personal training', 'weight loss', 'membership'],
    offerings: ['monthly membership', 'personal training', 'cardio and strength', 'zumba and group classes']
  },
  {
    id: 'yoga',
    label: 'Yoga & Meditation Studio',
    category: 'Health & Wellness',
    subcategory: 'Yoga Studio',
    archetype: 'spa-wellness',
    keywords: ['yoga', 'yoga studio', 'yoga classes', 'meditation', 'pranayama'],
    tags: ['yoga', 'meditation', 'wellness', 'classes', 'batch timings'],
    offerings: ['yoga classes', 'meditation sessions', 'breathing and pranayama', 'online batches']
  },
  {
    id: 'spa',
    label: 'Spa & Massage Centre',
    category: 'Health & Wellness',
    subcategory: 'Spa',
    archetype: 'spa-wellness',
    keywords: ['spa', 'massage', 'massage centre', 'massage center', 'body massage', 'aroma therapy', 'wellness spa'],
    tags: ['spa', 'massage', 'relaxation', 'body therapy', 'appointment'],
    offerings: ['body massage', 'aroma therapy', 'relaxation packages', 'home service']
  },
  {
    id: 'ayurveda',
    label: 'Ayurveda & Panchakarma Clinic',
    category: 'Health & Wellness',
    subcategory: 'Ayurveda',
    archetype: 'spa-wellness',
    keywords: ['ayurveda', 'ayurvedic clinic', 'panchakarma', 'herbal clinic', 'naturopathy'],
    tags: ['ayurveda', 'panchakarma', 'herbal', 'wellness', 'consultation'],
    offerings: ['ayurvedic consultation', 'panchakarma therapies', 'herbal medicines', 'lifestyle guidance']
  },
  {
    id: 'physio',
    label: 'Physiotherapy & Rehab Centre',
    category: 'Health & Wellness',
    subcategory: 'Physiotherapy',
    archetype: 'doctors',
    keywords: ['physiotherapy', 'physio', 'physio clinic', 'rehab centre', 'rehab center', 'rehabilitation'],
    tags: ['physiotherapy', 'rehab', 'pain relief', 'home visit', 'appointment'],
    offerings: ['physiotherapy sessions', 'pain management', 'post-surgery rehab', 'home visits']
  },
  {
    id: 'nutrition',
    label: 'Dietitian & Nutrition Clinic',
    category: 'Health & Wellness',
    subcategory: 'Nutrition',
    archetype: 'gym-fitness',
    keywords: ['dietitian', 'dietician', 'nutritionist', 'diet clinic', 'weight loss clinic', 'nutrition'],
    tags: ['diet plan', 'nutrition', 'weight loss', 'healthy diet', 'consultation'],
    offerings: ['custom diet plans', 'weight loss programmes', 'nutrition consultation', 'follow-up support']
  },

  // ── Doctors ───────────────────────────────────────────────────────────
  {
    id: 'dental',
    label: 'Dental Clinic & Dentist',
    category: 'Doctors',
    subcategory: 'Dental',
    archetype: 'doctors',
    keywords: ['dental', 'dental clinic', 'dentist', 'dant', 'teeth', 'tooth', 'root canal', 'braces', 'aligners'],
    tags: ['dental clinic', 'dentist', 'root canal', 'braces', 'appointment'],
    offerings: ['dental check-up', 'teeth cleaning', 'root canal treatment', 'braces and aligners']
  },
  {
    id: 'general-physician',
    label: 'General Physician & Clinic',
    category: 'Doctors',
    subcategory: 'General Physician',
    archetype: 'doctors',
    keywords: ['clinic', 'doctor', 'physician', 'general physician', 'family doctor', 'mbbs', 'medical clinic', 'health clinic'],
    tags: ['doctor', 'clinic', 'consultation', 'family doctor', 'appointment'],
    offerings: ['general consultation', 'health check-up', 'fever and seasonal care', 'follow-up visits']
  },
  {
    id: 'pediatrics',
    label: 'Child Specialist & Pediatric Clinic',
    category: 'Doctors',
    subcategory: 'Pediatrics',
    archetype: 'doctors',
    keywords: ['pediatric', 'pediatrician', 'paediatric', 'child specialist', 'baby doctor', 'child clinic'],
    tags: ['pediatrician', 'child specialist', 'baby care', 'vaccination', 'consultation'],
    offerings: ['child consultation', 'vaccination', 'growth and nutrition advice', 'newborn care']
  },
  {
    id: 'orthopedics',
    label: 'Orthopedic & Bone Clinic',
    category: 'Doctors',
    subcategory: 'Orthopedic',
    archetype: 'doctors',
    keywords: ['orthopedic', 'orthopaedic', 'ortho', 'bone specialist', 'fracture clinic', 'joint pain clinic'],
    tags: ['orthopedic', 'bone care', 'joint pain', 'fracture', 'consultation'],
    offerings: ['orthopedic consultation', 'fracture and injury care', 'joint pain treatment', 'rehab advice']
  },
  {
    id: 'diagnostics',
    label: 'Diagnostic & Pathology Lab',
    category: 'Doctors',
    subcategory: 'Diagnostics',
    archetype: 'doctors',
    keywords: ['diagnostic', 'diagnostics', 'pathology', 'blood test', 'path lab', 'lab', 'scan centre', 'scan center', 'x ray', 'ct scan', 'mri'],
    tags: ['diagnostics', 'pathology', 'blood test', 'scan centre', 'home collection'],
    offerings: ['blood tests', 'pathology lab', 'scans and X-ray', 'home sample collection']
  },
  {
    id: 'eye-clinic',
    label: 'Eye Clinic & Optical Store',
    category: 'Doctors',
    subcategory: 'Ophthalmology',
    archetype: 'doctors',
    keywords: ['eye clinic', 'eye specialist', 'ophthalmologist', 'optical shop', 'optical store', 'chashma', 'spectacles', 'lens shop'],
    tags: ['eye clinic', 'eye check-up', 'spectacles', 'contact lens', 'optical'],
    offerings: ['eye check-up', 'spectacles and frames', 'contact lenses', 'eye treatment']
  },
  {
    id: 'hospital',
    label: 'Hospital & Nursing Home',
    category: 'Doctors',
    subcategory: 'Multispeciality Hospital',
    archetype: 'doctors',
    keywords: ['hospital', 'nursing home', 'maternity home', 'multi speciality', 'multispeciality'],
    tags: ['hospital', 'nursing home', 'emergency', 'doctors', 'insurance'],
    offerings: ['outpatient consultation', 'emergency care', 'inpatient services', 'diagnostics']
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy & Medical Store',
    category: 'Health & Medical',
    subcategory: 'Chemists',
    archetype: 'pharmacy',
    keywords: ['pharmacy', 'chemist', 'chemist shop', 'medical store', 'medical stor', 'medicl store', 'medical shop', 'medicine shop', 'medicine', 'medicines', 'medical dukan', 'medical ki dukan', 'dawai', 'dawai ki dukan', 'dawai shop', 'drug store', 'generic medicine', 'surgical supplies', 'medical equipment'],
    tags: ['pharmacy', 'chemist', 'medicines', 'health supplements', 'home delivery'],
    offerings: ['prescription medicines', 'health supplements', 'surgical supplies', 'home delivery of medicines']
  },
  {
    id: 'old-age-home',
    label: 'Old Age Home & Nursing Care',
    category: 'Health & Medical',
    subcategory: 'Old Age Homes',
    archetype: 'doctors',
    keywords: ['old age home', 'old age care', 'nursing care', 'elder care', 'assisted living', 'retirement home', 'old age hostel', 'vridhashram', 'vriddhashram'],
    tags: ['old age home', 'nursing care', 'elder care', 'assisted living', '24x7 care'],
    offerings: ['residential rooms', 'nursing and personal care', 'physiotherapy support', 'nutritious meals']
  },

  // ── Home Services ─────────────────────────────────────────────────────
  {
    id: 'plumber',
    label: 'Plumber & Plumbing Services',
    category: 'Home Services',
    subcategory: 'Plumbing',
    archetype: 'home-services',
    keywords: ['plumber', 'plumbing', 'plumber service', 'nal', 'tap repair', 'pipe fitting', 'leak repair'],
    tags: ['plumber', 'plumbing', 'tap repair', 'pipe fitting', 'home service'],
    offerings: ['tap and pipe repair', 'bathroom fitting', 'leak repair', 'new plumbing work']
  },
  {
    id: 'electrician',
    label: 'Electrician & Electrical Services',
    category: 'Home Services',
    subcategory: 'Electrical',
    archetype: 'home-services',
    keywords: ['electrician', 'electrical', 'bijli', 'wiring', 'fan repair', 'switchboard repair', 'electrical work'],
    tags: ['electrician', 'wiring', 'fan repair', 'switchboard', 'home service'],
    offerings: ['house wiring', 'fan and light repair', 'switchboard repair', 'electrical installation']
  },
  {
    id: 'ac-appliance-repair',
    label: 'AC & Appliance Repair',
    category: 'Home Services',
    subcategory: 'Appliance Repair',
    archetype: 'home-services',
    keywords: ['ac repair', 'ac service', 'ac mechanic', 'air conditioner repair', 'fridge repair', 'washing machine repair', 'geyser repair', 'microwave repair'],
    tags: ['ac repair', 'ac service', 'appliance repair', 'fridge repair', 'home service'],
    offerings: ['AC service and repair', 'refrigerator repair', 'washing machine repair', 'gas refilling']
  },
  {
    id: 'carpenter',
    label: 'Carpenter & Furniture Work',
    category: 'Home Services',
    subcategory: 'Carpentry',
    archetype: 'home-services',
    keywords: ['carpenter', 'carpentry', 'mistri', 'badhai', 'badhai mistri', 'furniture repair', 'wood work', 'modular work'],
    tags: ['carpenter', 'carpentry', 'furniture repair', 'wood work', 'home service'],
    offerings: ['furniture repair', 'door and window work', 'modular carpentry', 'custom wood work']
  },
  {
    id: 'house-painter',
    label: 'House Painter & Painting Service',
    category: 'Home Services',
    subcategory: 'Painting',
    archetype: 'home-services',
    keywords: ['painter', 'painting service', 'house painting', 'wall painting', 'distemper', 'putty work'],
    tags: ['house painting', 'painter', 'wall painting', 'putty', 'home service'],
    offerings: ['house painting', 'wall putty and primer', 'texture and stencil work', 'repainting']
  },
  {
    id: 'pest-control',
    label: 'Pest Control Services',
    category: 'Home Services',
    subcategory: 'Pest Control',
    archetype: 'home-services',
    keywords: ['pest control', 'termite control', 'cockroach control', 'fumigation', 'kide makoda'],
    tags: ['pest control', 'termite control', 'fumigation', 'home service', 'office service'],
    offerings: ['termite control', 'cockroach and mosquito control', 'fumigation', 'annual maintenance']
  },
  {
    id: 'home-cleaning',
    label: 'Home & Office Cleaning Service',
    category: 'Home Services',
    subcategory: 'Cleaning',
    archetype: 'laundry-cleaning',
    keywords: ['home cleaning', 'house cleaning', 'deep cleaning', 'sofa cleaning', 'office cleaning', 'housekeeping', 'sanitization', 'sanitisation'],
    tags: ['deep cleaning', 'home cleaning', 'sofa cleaning', 'housekeeping', 'sanitization'],
    offerings: ['home deep cleaning', 'sofa and carpet cleaning', 'office cleaning', 'bathroom cleaning']
  },
  {
    id: 'ro-service',
    label: 'RO & Water Purifier Service',
    category: 'Home Services',
    subcategory: 'RO Service',
    archetype: 'home-services',
    keywords: ['ro service', 'ro repair', 'water purifier', 'water purifier repair', 'aquaguard repair', 'purifier service'],
    tags: ['ro service', 'water purifier', 'filter change', 'repair', 'home service'],
    offerings: ['RO service and repair', 'filter replacement', 'new purifier installation', 'annual maintenance']
  },
  {
    id: 'interior-design',
    label: 'Interior Designer & Modular Kitchen',
    category: 'Home Services',
    subcategory: 'Interior Design',
    archetype: 'interior-design',
    keywords: ['interior designer', 'interior design', 'interior decorator', 'modular kitchen', 'wardrobe', 'false ceiling', 'home interior', 'office interior'],
    tags: ['interior design', 'modular kitchen', 'wardrobe', 'false ceiling', 'turnkey interiors'],
    offerings: ['home interiors', 'modular kitchen', 'wardrobe and storage', 'false ceiling and lighting']
  },
  {
    id: 'solar-energy',
    label: 'Solar Panel & Inverter Dealer',
    category: 'Home Services',
    subcategory: 'Solar Installation',
    archetype: 'solar-energy',
    keywords: ['solar', 'solar panel', 'solar panels', 'solar installation', 'solar company', 'rooftop solar', 'inverter shop', 'battery shop', 'power backup'],
    tags: ['solar', 'solar panel', 'inverter', 'battery', 'power backup'],
    offerings: ['rooftop solar installation', 'solar panels', 'inverters and batteries', 'net metering support']
  },
  {
    id: 'laundry',
    label: 'Laundry & Dry Cleaning Service',
    category: 'Home Services',
    subcategory: 'Laundry',
    archetype: 'laundry-cleaning',
    keywords: ['laundry', 'dry cleaning', 'dry clean', 'dhobi', 'ironing', 'steam ironing', 'clothes washing', 'laundry service'],
    tags: ['laundry', 'dry cleaning', 'ironing', 'steam press', 'pickup delivery'],
    offerings: ['laundry service', 'dry cleaning', 'steam ironing', 'pickup and delivery']
  },

  // ── Repair Services ───────────────────────────────────────────────────
  {
    id: 'mobile-repair',
    label: 'Mobile Repair & Service Centre',
    category: 'Repair Services',
    subcategory: 'Mobile Repair',
    archetype: 'home-services',
    keywords: ['mobile repair', 'mobile service centre', 'mobile service center', 'phone repair', 'smartphone repair', 'screen repair'],
    tags: ['mobile repair', 'screen replacement', 'battery repair', 'quick service', 'warranty'],
    offerings: ['screen replacement', 'battery replacement', 'charging port repair', 'software service']
  },
  {
    id: 'laptop-repair',
    label: 'Laptop & Computer Repair',
    category: 'Repair Services',
    subcategory: 'Laptop Repair',
    archetype: 'home-services',
    keywords: ['laptop repair', 'computer repair', 'pc repair', 'desktop repair', 'laptop service', 'computer service'],
    tags: ['laptop repair', 'computer repair', 'data recovery', 'onsite service', 'warranty'],
    offerings: ['laptop repair', 'desktop and PC service', 'software installation', 'data recovery']
  },
  {
    id: 'tv-repair',
    label: 'TV & Electronics Repair',
    category: 'Repair Services',
    subcategory: 'Electronics Repair',
    archetype: 'home-services',
    keywords: ['tv repair', 'television repair', 'led tv repair', 'speaker repair', 'home theatre repair'],
    tags: ['tv repair', 'led tv', 'home theatre', 'electronics repair', 'home service'],
    offerings: ['LED TV repair', 'speaker and home theatre repair', 'panel and board repair', 'installation']
  },

  // ── Automobile ────────────────────────────────────────────────────────
  {
    id: 'car-service',
    label: 'Car Service & Garage',
    category: 'Automobile',
    subcategory: 'Car Service',
    archetype: 'automobile',
    keywords: ['car service', 'car repair', 'garage', 'garege', 'mechanic', 'car mechanic', 'car workshop', 'denting', 'painting', 'wheel alignment'],
    tags: ['car service', 'car repair', 'denting painting', 'wheel alignment', 'workshop'],
    offerings: ['periodic car service', 'denting and painting', 'wheel alignment', 'engine repair']
  },
  {
    id: 'bike-service',
    label: 'Bike & Two-Wheeler Service',
    category: 'Automobile',
    subcategory: 'Bike Service',
    archetype: 'automobile',
    keywords: ['bike service', 'bike repair', 'two wheeler', 'two wheeler service', 'motorcycle service', 'scooter repair', 'bike mechanic', 'puncture'],
    tags: ['bike service', 'two wheeler', 'puncture', 'bike repair', 'workshop'],
    offerings: ['periodic bike service', 'puncture repair', 'engine and brake work', 'scooter servicing']
  },
  {
    id: 'tyre-shop',
    label: 'Tyre & Wheel Alignment Shop',
    category: 'Automobile',
    subcategory: 'Tyres',
    archetype: 'automobile',
    keywords: ['tyre', 'tyre shop', 'tire shop', 'puncture', 'wheel alignment', 'wheel balancing', 'tyre repair'],
    tags: ['tyres', 'puncture', 'wheel alignment', 'wheel balancing', 'car care'],
    offerings: ['new tyres', 'puncture repair', 'wheel alignment and balancing', 'nitrogen filling']
  },
  {
    id: 'car-dealer',
    label: 'Car Showroom & Dealer',
    category: 'Automobile',
    subcategory: 'Showroom',
    archetype: 'automobile',
    keywords: ['car showroom', 'car dealer', 'car sales', 'used car', 'second hand car', 'new car'],
    tags: ['car showroom', 'new cars', 'used cars', 'finance help', 'test drive'],
    offerings: ['new car sales', 'used car sales', 'finance assistance', 'test drives']
  },
  {
    id: 'car-wash',
    label: 'Car Wash & Detailing Studio',
    category: 'Automobile',
    subcategory: 'Detailing',
    archetype: 'automobile',
    keywords: ['car wash', 'car detailing', 'ceramic coating', 'car polish', 'car cleaning'],
    tags: ['car wash', 'detailing', 'ceramic coating', 'polishing', 'doorstep service'],
    offerings: ['car washing', 'interior cleaning', 'ceramic coating', 'polishing and detailing']
  },
  {
    id: 'auto-parts',
    label: 'Auto Parts & Spare Parts Shop',
    category: 'Automobile',
    subcategory: 'Spare Parts',
    archetype: 'automobile',
    keywords: ['spare parts', 'auto parts', 'car parts', 'bike parts', 'automobile parts', 'accessories shop'],
    tags: ['spare parts', 'auto parts', 'car accessories', 'bike accessories', 'genuine parts'],
    offerings: ['car spare parts', 'bike spare parts', 'accessories', 'genuine parts']
  },
  {
    id: 'bicycle',
    label: 'Bicycle Shop & Repair',
    category: 'Automobile',
    subcategory: 'Bicycles',
    archetype: 'automobile',
    keywords: ['bicycle', 'bicycle shop', 'cycle shop', 'bicycle repair', 'cycle repair', 'rickshaw'],
    tags: ['bicycle', 'cycle shop', 'cycle repair', 'spare parts', 'accessories'],
    offerings: ['new bicycles', 'cycle repair', 'spare parts', 'accessories']
  },

  // ── Electronics ───────────────────────────────────────────────────────
  {
    id: 'mobile-shop',
    label: 'Mobile Phone Shop',
    category: 'Electronics',
    subcategory: 'Mobile Store',
    archetype: 'electronics',
    keywords: ['mobile shop', 'mobile store', 'mobile', 'mobiles', 'smartphone shop', 'smartphone', 'mobile dealer', 'iphone shop', 'phone shop', 'mobile accessories'],
    tags: ['mobile shop', 'smartphones', 'accessories', 'recharge', 'emi options'],
    offerings: ['smartphones', 'mobile accessories', 'recharge and SIM', 'exchange offers']
  },
  {
    id: 'computer-shop',
    label: 'Computer & Laptop Store',
    category: 'Electronics',
    subcategory: 'Laptop & Computer',
    archetype: 'electronics',
    keywords: ['computer shop', 'laptop shop', 'computer store', 'laptop store', 'pc shop', 'computer sales'],
    tags: ['computer shop', 'laptops', 'desktop', 'accessories', 'installation'],
    offerings: ['laptops and desktops', 'computer accessories', 'installation and setup', 'annual maintenance']
  },
  {
    id: 'appliance-store',
    label: 'Home Appliance Store',
    category: 'Electronics',
    subcategory: 'Home Appliances',
    archetype: 'electronics',
    keywords: ['home appliance', 'appliances shop', 'fridge shop', 'washing machine shop', 'ac dealer', 'television shop', 'tv showroom'],
    tags: ['home appliances', 'fridge', 'washing machine', 'ac', 'tv'],
    offerings: ['refrigerators', 'washing machines', 'air conditioners', 'televisions']
  },
  {
    id: 'electronics-store',
    label: 'Electronics & Gadget Store',
    category: 'Electronics',
    subcategory: 'TV & Audio',
    archetype: 'electronics',
    keywords: ['electronics', 'electronics shop', 'electronic store', 'gadget shop', 'audio video', 'speaker shop'],
    tags: ['electronics', 'gadgets', 'audio video', 'accessories', 'demo available'],
    offerings: ['electronic gadgets', 'audio and video systems', 'smart devices', 'accessories']
  },

  // ── Real Estate ───────────────────────────────────────────────────────
  {
    id: 'property-dealer',
    label: 'Real Estate Agent & Property Dealer',
    category: 'Real Estate',
    subcategory: 'Residential',
    archetype: 'real-estate',
    keywords: ['real estate', 'property dealer', 'property broker', 'realtor', 'property consultant', 'flat broker', 'house broker', 'plot dealer', 'makan', 'zameen'],
    tags: ['property', 'flats', 'plots', 'site visit', 'local agent'],
    offerings: ['flat and house sale', 'plot and land deals', 'rental assistance', 'site visits']
  },
  {
    id: 'builder',
    label: 'Builder & Property Developer',
    category: 'Real Estate',
    subcategory: 'Residential',
    archetype: 'real-estate',
    keywords: ['builder', 'developer', 'construction company', 'apartment builder', 'real estate developer', 'housing project'],
    tags: ['builder', 'developer', 'residential projects', 'apartments', 'site visit'],
    offerings: ['residential projects', 'apartments and flats', 'plot development', 'construction support']
  },
  {
    id: 'rentals',
    label: 'Flat, Shop & PG Rentals',
    category: 'Real Estate',
    subcategory: 'Rentals',
    archetype: 'real-estate',
    keywords: ['rent', 'rental', 'flat rent', 'house rent', 'shop rent', 'pg', 'hostel', 'kiraya', 'lease'],
    tags: ['rentals', 'flats', 'shops', 'pg', 'lease'],
    offerings: ['flat rentals', 'shop and office rentals', 'PG and hostel rooms', 'lease support']
  },

  // ── Education ─────────────────────────────────────────────────────────
  {
    id: 'coaching',
    label: 'Coaching & Tuition Classes',
    category: 'Education',
    subcategory: 'Coaching',
    archetype: 'education',
    keywords: ['coaching', 'coaching centre', 'coaching center', 'tuition', 'tution', 'tuition classes', 'classes', 'study centre', 'study center'],
    tags: ['coaching', 'tuition', 'small batches', 'test series', 'admissions open'],
    offerings: ['school tuition', 'subject coaching', 'test series', 'doubt clearing']
  },
  {
    id: 'school',
    label: 'School & Play School',
    category: 'Education',
    subcategory: 'Play School',
    archetype: 'education',
    keywords: ['school', 'play school', 'preschool', 'kindergarten', 'nursery school', 'daycare', 'vidyalaya'],
    tags: ['school', 'play school', 'daycare', 'admissions open', 'activity based learning'],
    offerings: ['pre-primary classes', 'daycare', 'primary education', 'activity based learning']
  },
  {
    id: 'computer-institute',
    label: 'Computer & Coding Institute',
    category: 'Education',
    subcategory: 'Coding',
    archetype: 'education',
    keywords: ['computer classes', 'computer institute', 'coding classes', 'programming classes', 'software training', 'it training'],
    tags: ['computer classes', 'coding', 'certificate course', 'practical training', 'admissions open'],
    offerings: ['computer basics', 'programming and coding', 'office software', 'certificate courses']
  },
  {
    id: 'spoken-english',
    label: 'Spoken English & IELTS Institute',
    category: 'Education',
    subcategory: 'Spoken English',
    archetype: 'education',
    keywords: ['spoken english', 'english speaking', 'ielts', 'toefl', 'communication classes', 'personality development'],
    tags: ['spoken english', 'ielts', 'communication skills', 'batch timings', 'admissions open'],
    offerings: ['spoken English batches', 'IELTS preparation', 'interview practice', 'personality development']
  },
  {
    id: 'music-dance',
    label: 'Music, Dance & Art Classes',
    category: 'Education',
    subcategory: 'Music',
    archetype: 'education',
    keywords: ['music classes', 'dance classes', 'art classes', 'drawing classes', 'guitar classes', 'keyboard classes', 'singing classes'],
    tags: ['music classes', 'dance classes', 'drawing', 'weekend batches', 'all age groups'],
    offerings: ['music classes', 'dance classes', 'drawing and art', 'weekend batches']
  },
  {
    id: 'driving-school',
    label: 'Driving School & Motor Training',
    category: 'Education',
    subcategory: 'Driving School',
    archetype: 'education',
    keywords: ['driving school', 'motor training', 'car driving classes', 'driving classes', 'driving licence'],
    tags: ['driving school', 'car driving', 'licence help', 'flexible slots', 'practical training'],
    offerings: ['car driving lessons', 'licence assistance', 'flexible timings', 'practical training']
  },
  {
    id: 'exam-coaching',
    label: 'Competitive Exam Coaching',
    category: 'Education',
    subcategory: 'Test Prep',
    archetype: 'education',
    keywords: ['neet coaching', 'jee coaching', 'upsc coaching', 'railway coaching', 'ssc coaching', 'exam prep', 'competitive exam'],
    tags: ['competitive exams', 'test prep', 'mock tests', 'study material', 'admissions open'],
    offerings: ['NEET and JEE coaching', 'UPSC and SSC coaching', 'mock tests', 'study material']
  },

  // ── Travel Booking ────────────────────────────────────────────────────
  {
    id: 'travel-agency',
    label: 'Travel Agency & Tour Operator',
    category: 'Travel Booking',
    subcategory: 'Domestic Packages',
    archetype: 'travel-hotel',
    keywords: ['travel agency', 'tour operator', 'travel agent', 'tour', 'holiday package', 'trip planner', 'holiday planner', 'tourism'],
    tags: ['travel packages', 'tour', 'holiday', 'custom itinerary', 'hotel booking'],
    offerings: ['domestic tour packages', 'holiday planning', 'hotel and cab booking', 'custom itineraries']
  },
  {
    id: 'visa-consultant',
    label: 'Visa & Immigration Consultant',
    category: 'Travel Booking',
    subcategory: 'Visa Assistance',
    archetype: 'travel-hotel',
    keywords: ['visa consultant', 'visa agent', 'immigration consultant', 'visa service', 'passport agent', 'schengen visa'],
    tags: ['visa assistance', 'immigration', 'passport help', 'documentation', 'appointment'],
    offerings: ['visa documentation', 'immigration guidance', 'passport assistance', 'appointment support']
  },
  {
    id: 'hotel-stay',
    label: 'Hotel, Lodge & Guest House',
    category: 'Travel Booking',
    subcategory: 'Hotel Booking',
    archetype: 'hotel-stay',
    keywords: ['hotel', 'hotel booking', 'lodge', 'guest house', 'guesthouse', 'homestay', 'resort', 'rooms available', 'stay'],
    tags: ['hotel', 'rooms', 'stay', 'family rooms', 'booking'],
    offerings: ['AC and non-AC rooms', 'family rooms', 'room booking', 'meal service']
  },

  // ── Wedding Planning ──────────────────────────────────────────────────
  {
    id: 'wedding-planner',
    label: 'Wedding Planner & Event Management',
    category: 'Wedding Planning',
    subcategory: 'Full Planning',
    archetype: 'wedding-events',
    keywords: ['wedding planner', 'wedding planning', 'event planner', 'event management', 'shaadi planner', 'marriage planner', 'event organiser', 'event organizer'],
    tags: ['wedding planning', 'event management', 'venue', 'decor', 'packages'],
    offerings: ['wedding planning', 'venue and decor coordination', 'catering coordination', 'event management']
  },
  {
    id: 'decorator',
    label: 'Wedding Decorator & Tent House',
    category: 'Wedding Planning',
    subcategory: 'Decor',
    archetype: 'wedding-events',
    keywords: ['wedding decorator', 'decorator', 'decoration', 'tent house', 'stage decoration', 'light decoration', 'balloon decoration', 'mandap'],
    tags: ['wedding decor', 'tent house', 'stage decoration', 'lighting', 'flower decor'],
    offerings: ['stage and mandap decoration', 'tent and seating', 'lighting setup', 'theme decoration']
  },
  {
    id: 'photographer',
    label: 'Wedding Photographer & Videographer',
    category: 'Wedding Planning',
    subcategory: 'Photography',
    archetype: 'photography',
    keywords: ['photographer', 'photography', 'videographer', 'videography', 'photo studio', 'video studio', 'pre wedding shoot', 'drone photography'],
    tags: ['photography', 'videography', 'pre-wedding shoot', 'drone', 'albums'],
    offerings: ['wedding photography', 'videography and cinematic films', 'pre-wedding shoots', 'albums and prints']
  },

  // ── B2B Suppliers & professional services ─────────────────────────────
  {
    id: 'ca-firm',
    label: 'CA Firm & Tax Consultant',
    category: 'B2B Suppliers',
    subcategory: 'CA & Tax Services',
    archetype: 'professional-services',
    keywords: ['ca firm', 'chartered accountant', 'ca office', 'accountant', 'accounting', 'gst consultant', 'gst filing', 'tax consultant', 'itr filing', 'tax filing', 'audit firm', 'bookkeeping'],
    tags: ['CA firm', 'GST filing', 'income tax', 'audit', 'compliance'],
    offerings: ['GST registration and filing', 'income tax and ITR', 'accounting and bookkeeping', 'audit support']
  },
  {
    id: 'lawyer',
    label: 'Lawyer & Legal Consultant',
    category: 'B2B Suppliers',
    subcategory: 'Legal Services',
    archetype: 'professional-services',
    keywords: ['lawyer', 'advocate', 'vakil', 'legal consultant', 'legal advisor', 'court case', 'civil lawyer', 'criminal lawyer', 'property lawyer'],
    tags: ['lawyer', 'legal advice', 'advocate', 'court cases', 'documentation'],
    offerings: ['legal consultation', 'civil and criminal cases', 'property and family matters', 'documentation']
  },
  {
    id: 'hr-staffing',
    label: 'Manpower & Staffing Agency',
    category: 'B2B Suppliers',
    subcategory: 'Manpower Supply',
    archetype: 'security-manpower',
    keywords: ['manpower', 'men power', 'man power', 'menpower', 'manpower supply', 'man power supply', 'men power supply', 'menpower supply', 'staffing', 'staffing agency', 'labour supply', 'labor supply', 'labour contractor', 'workforce supply', 'staff supply', 'worker supply', 'recruitment agency', 'placement agency', 'job consultancy', 'hr consultancy'],
    tags: ['manpower supply', 'staffing', 'labour supply', 'recruitment', 'contract staffing'],
    offerings: ['manpower supply', 'contract staffing', 'skilled and unskilled labour', 'recruitment support']
  },
  {
    id: 'security-services',
    label: 'Security Guard & CCTV Services',
    category: 'B2B Suppliers',
    subcategory: 'Security Services',
    archetype: 'security-manpower',
    keywords: ['security agency', 'security guard', 'security services', 'guards', 'watchman', 'cctv installation', 'cctv dealer', 'security system', 'bouncer'],
    tags: ['security guard', 'security agency', 'CCTV', 'bouncers', 'facility security'],
    offerings: ['trained security guards', 'CCTV installation', 'event bouncers', 'facility security']
  },
  {
    id: 'software-company',
    label: 'Software & IT Company',
    category: 'B2B Suppliers',
    subcategory: 'Software Development',
    archetype: 'software-digital',
    keywords: ['software company', 'it company', 'it services', 'software development', 'app development', 'website development', 'web development', 'web design', 'website design', 'erp software', 'crm software'],
    tags: ['software development', 'website development', 'mobile apps', 'IT services', 'support'],
    offerings: ['website development', 'mobile app development', 'custom software and ERP', 'IT support']
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing & SEO Agency',
    category: 'B2B Suppliers',
    subcategory: 'Digital Marketing',
    archetype: 'software-digital',
    keywords: ['digital marketing', 'seo services', 'seo agency', 'social media marketing', 'google ads', 'online marketing', 'branding agency'],
    tags: ['digital marketing', 'SEO', 'social media', 'Google Ads', 'branding'],
    offerings: ['SEO services', 'social media marketing', 'Google Ads campaigns', 'branding and creatives']
  },
  {
    id: 'printing-packaging',
    label: 'Printing Press & Packaging Supplier',
    category: 'B2B Suppliers',
    subcategory: 'Printing & Packaging',
    archetype: 'packaging-printing',
    keywords: ['printing press', 'printing', 'packaging', 'packaging box', 'carton box', 'flex printing', 'banner printing', 'visiting card printing', 'label printing', 'brochure printing'],
    tags: ['printing press', 'packaging boxes', 'flex printing', 'visiting cards', 'bulk orders'],
    offerings: ['offset and digital printing', 'packaging boxes', 'flex and banner printing', 'visiting cards and brochures']
  },
  {
    id: 'wholesale-supplier',
    label: 'Wholesale Supplier & Manufacturer',
    category: 'B2B Suppliers',
    subcategory: 'Wholesale Supply',
    archetype: 'b2b-industrial',
    keywords: ['wholesale', 'wholesaler', 'distributor', 'supplier', 'manufacturer', 'factory', 'bulk supply', 'trading company', 'industrial supplier', 'exporter', 'importer'],
    tags: ['wholesale', 'bulk supply', 'manufacturer', 'distributor', 'trade enquiry'],
    offerings: ['bulk supply', 'wholesale distribution', 'manufacturing', 'trade enquiries']
  },
  {
    id: 'building-contractor',
    label: 'Building Contractor & Construction Materials',
    category: 'B2B Suppliers',
    subcategory: 'Construction Material',
    archetype: 'construction-materials',
    keywords: ['contractor', 'building contractor', 'civil contractor', 'thekedar', 'construction', 'building material', 'cement dealer', 'steel dealer', 'sariya', 'bricks', 'tiles', 'marble', 'granite', 'hardware shop', 'paint shop', 'plywood'],
    tags: ['construction', 'building material', 'cement', 'steel', 'tiles and marble'],
    offerings: ['building materials', 'cement and steel', 'tiles and marble', 'civil construction work']
  },
  {
    id: 'marble-granite',
    label: 'Marble, Granite & Stone Dealer',
    category: 'Marble, Granite & Stones',
    subcategory: 'Marble & Granite',
    archetype: 'construction-materials',
    keywords: ['marble', 'granite', 'marble dealer', 'granite dealer', 'marble granite', 'stone dealer', 'sandstone', 'kota stone', 'makrana', 'marble tiles', 'granite tiles', 'marble slab', 'granite slab'],
    tags: ['marble', 'granite', 'tiles', 'stone dealer', 'building material'],
    offerings: ['marble slabs', 'granite tiles', 'sandstone and kota stone', 'cutting and polishing']
  },
  {
    id: 'chemicals',
    label: 'Chemicals, Dyes & Solvents Supplier',
    category: 'Chemicals, Dyes & Solvents',
    subcategory: 'Industrial Chemicals',
    archetype: 'b2b-industrial',
    keywords: ['chemical supplier', 'chemicals', 'dyes', 'solvents', 'industrial chemical', 'acid supplier'],
    tags: ['industrial chemicals', 'dyes', 'solvents', 'bulk supply', 'trade enquiry'],
    offerings: ['industrial chemicals', 'dyes and pigments', 'solvents', 'bulk supply']
  },
  {
    id: 'logistics',
    label: 'Packers, Movers & Transport',
    category: 'B2B Suppliers',
    subcategory: 'Transport & Logistics',
    archetype: 'logistics',
    keywords: ['packers and movers', 'packers', 'movers', 'transport', 'transporter', 'courier', 'cargo', 'freight', 'logistics', 'goods transport', 'tempo', 'truck transport'],
    tags: ['packers and movers', 'transport', 'logistics', 'courier', 'cargo'],
    offerings: ['house shifting', 'goods transport', 'packers and movers', 'courier and cargo']
  },
  {
    id: 'finance-advisor',
    label: 'Loan & Insurance Advisor',
    category: 'B2B Suppliers',
    subcategory: 'Loan & Insurance',
    archetype: 'finance-insurance',
    keywords: ['insurance agent', 'insurance advisor', 'loan agent', 'loan consultant', 'personal loan', 'home loan', 'car loan', 'business loan', 'mutual fund advisor', 'financial advisor'],
    tags: ['loans', 'insurance', 'mutual funds', 'EMI options', 'financial advice'],
    offerings: ['home and personal loans', 'business loans', 'life and health insurance', 'mutual fund guidance']
  },
  {
    id: 'agri-supplies',
    label: 'Seeds, Fertilizer & Farm Supplies',
    category: 'B2B Suppliers',
    subcategory: 'Seeds & Fertilizer',
    archetype: 'agriculture',
    keywords: ['seeds', 'seed shop', 'fertilizer', 'khad', 'pesticide', 'agri input', 'farm supplies', 'tractor parts', 'nursery', 'plant nursery'],
    tags: ['seeds', 'fertilizer', 'pesticides', 'farm supplies', 'nursery'],
    offerings: ['seeds and seedlings', 'fertilizers', 'pesticides', 'farm equipment']
  },
  {
    id: 'packaging-machines',
    label: 'Packaging Machines & Goods',
    category: 'Packaging Machines & Goods',
    subcategory: 'Packaging Box & Cartons',
    archetype: 'b2b-industrial',
    keywords: ['packaging machine', 'packaging machinery', 'packaging goods', 'barcode labels', 'packaging bottles', 'packaging jars', 'cartons supplier'],
    tags: ['packaging machines', 'cartons', 'labels', 'packaging goods', 'bulk supply'],
    offerings: ['packaging machines', 'cartons and boxes', 'barcode labels', 'bottles and jars']
  },
  {
    id: 'mechanical-parts',
    label: 'Mechanical Parts & Industrial Spares',
    category: 'Mechanical Parts & Spares',
    subcategory: 'Nuts, Bolts & Screws',
    archetype: 'b2b-industrial',
    keywords: ['mechanical parts', 'machine parts', 'bearings', 'gears', 'valves', 'hydraulic', 'pneumatic', 'nuts bolts', 'fasteners', 'industrial spares'],
    tags: ['mechanical parts', 'bearings', 'valves', 'fasteners', 'industrial spares'],
    offerings: ['mechanical parts', 'bearings and gears', 'valves and fittings', 'fasteners']
  },
  {
    id: 'lab-instruments',
    label: 'Lab Instruments & Testing Equipment',
    category: 'Lab Instruments & Supplies',
    subcategory: 'Test Equipment & Devices',
    archetype: 'b2b-industrial',
    keywords: ['lab instruments', 'laboratory equipment', 'lab equipment', 'testing equipment', 'microscope', 'scientific instruments', 'measuring instruments'],
    tags: ['lab instruments', 'testing equipment', 'microscopes', 'measuring devices', 'lab supplies'],
    offerings: ['lab instruments', 'testing equipment', 'microscopes', 'measuring devices']
  },
  {
    id: 'industrial-machinery',
    label: 'Industrial Machinery & Plant Equipment',
    category: 'Industrial Plants & Machinery',
    subcategory: 'Machines & Equipments',
    archetype: 'b2b-industrial',
    keywords: ['industrial machine', 'industrial machinery', 'machinery', 'plant machinery', 'cnc machine', 'lathe machine', 'welding machine', 'power tools'],
    tags: ['industrial machinery', 'plant equipment', 'machine tools', 'power tools', 'after-sales support'],
    offerings: ['industrial machines', 'plant equipment', 'machine tools', 'installation and support']
  },

  // ── Furniture, home & lifestyle ───────────────────────────────────────
  {
    id: 'furniture',
    label: 'Furniture Showroom & Custom Furniture',
    category: 'Furniture & Supplies',
    subcategory: 'Home Furniture & Fixture',
    archetype: 'furniture-decor',
    keywords: ['furniture', 'furniture shop', 'sofa', 'bed', 'mattress', 'office furniture', 'wooden furniture', 'custom furniture'],
    tags: ['furniture', 'sofa', 'beds', 'mattresses', 'custom furniture'],
    offerings: ['home furniture', 'office furniture', 'sofas and beds', 'custom furniture']
  },
  {
    id: 'handicrafts',
    label: 'Handicrafts & Home Decor',
    category: 'Handicrafts & Art',
    subcategory: 'Home Decor',
    archetype: 'furniture-decor',
    keywords: ['handicraft', 'handicrafts', 'handmade', 'home decor', 'decorative items', 'pottery', 'sculpture', 'artisan', 'wall art'],
    tags: ['handmade', 'handicraft', 'home decor', 'pottery', 'custom order'],
    offerings: ['handmade crafts', 'home decor pieces', 'pottery and sculptures', 'custom orders']
  },
  {
    id: 'kitchenware',
    label: 'Kitchenware & Utensils Store',
    category: 'Kitchen Utensils & Appliances',
    subcategory: 'Dinnerware & Serveware',
    archetype: 'furniture-decor',
    keywords: ['kitchenware', 'kitchen utensils', 'utensils shop', 'cookware', 'dinnerware', 'crockery', 'steel utensils', 'tiffin box'],
    tags: ['kitchenware', 'utensils', 'cookware', 'dinnerware', 'steel utensils'],
    offerings: ['kitchen utensils', 'cookware', 'dinnerware and crockery', 'steel storage']
  },
  {
    id: 'jewellery',
    label: 'Jewellery & Gold Shop',
    category: 'Handicrafts & Art',
    subcategory: 'Jewellery',
    archetype: 'jewellery',
    keywords: ['jewellery', 'jewelry', 'jeweller', 'jewels', 'jewelry shop', 'gold shop', 'gold jewellery', 'silver jewellery', 'diamond ring', 'kundan', 'bangles', 'ornaments', 'goldsmith'],
    tags: ['jewellery', 'gold', 'silver', 'diamond', 'bridal jewellery'],
    offerings: ['gold and silver jewellery', 'diamond rings', 'bridal sets', 'custom designs']
  },

  // ── Other consumer & community ────────────────────────────────────────
  {
    id: 'pets',
    label: 'Pet Shop & Veterinary Clinic',
    category: 'Health & Wellness',
    subcategory: 'Pet Care',
    archetype: 'pets',
    keywords: ['pet shop', 'pet store', 'pet clinic', 'veterinary', 'vet', 'dog grooming', 'cat grooming', 'pet grooming', 'aquarium', 'pet food'],
    tags: ['pet shop', 'veterinary', 'pet grooming', 'pet food', 'aquarium'],
    offerings: ['pet food and accessories', 'veterinary consultation', 'pet grooming', 'aquarium supplies']
  },
  {
    id: 'books-stationery',
    label: 'Book Store & Stationery Shop',
    category: 'Books & Stationery',
    subcategory: 'Books',
    archetype: 'books-sports',
    keywords: ['book shop', 'book store', 'books', 'stationery', 'stationery shop', 'stationery store', 'pen shop', 'notebook shop'],
    tags: ['books', 'stationery', 'school supplies', 'office supplies', 'gifts'],
    offerings: ['academic and general books', 'stationery', 'school and office supplies', 'art materials']
  },
  {
    id: 'sports-toys',
    label: 'Sports Goods & Toy Shop',
    category: 'Sports Goods, Toys & Games',
    subcategory: 'Sports Goods',
    archetype: 'books-sports',
    keywords: ['sports shop', 'sports store', 'sports goods', 'cricket bat', 'football', 'badminton', 'toy shop', 'toys', 'games'],
    tags: ['sports goods', 'toys', 'games', 'cricket', 'badminton'],
    offerings: ['sports equipment', 'toys and games', 'fitness accessories', 'gift items']
  },
  {
    id: 'florist',
    label: 'Florist & Gift Shop',
    category: 'Other',
    subcategory: 'Flowers & Gifts',
    archetype: 'florist-gifts',
    keywords: ['florist', 'flower shop', 'flowers', 'phool', 'bouquet', 'gift shop', 'gift store', 'gift hamper', 'balloon'],
    tags: ['flowers', 'bouquet', 'gifts', 'hampers', 'same day delivery'],
    offerings: ['fresh flower bouquets', 'gift hampers', 'balloon decoration', 'same-day delivery']
  },
  {
    id: 'ngo',
    label: 'NGO, Trust & Social Organisation',
    category: 'Other',
    subcategory: 'NGO & Trust',
    archetype: 'ngo-social',
    keywords: ['ngo', 'trust', 'foundation', 'charity', 'welfare society', 'social organisation', 'ashram', 'temple', 'mandir', 'church', 'masjid', 'gurudwara'],
    tags: ['NGO', 'trust', 'community', 'charity', 'volunteers'],
    offerings: ['community programmes', 'charitable drives', 'volunteer activities', 'donation support']
  },
  {
    id: 'astrology',
    label: 'Astrologer & Vastu Consultant',
    category: 'Astrology',
    subcategory: 'Astrologers',
    archetype: 'other',
    keywords: ['astrologer', 'astrology', 'jyotish', 'kundli', 'janam kundli', 'horoscope', 'vastu consultant', 'vastu consultation', 'vastu shastra', 'vastu', 'numerologist', 'numerology', 'palmist'],
    tags: ['astrology', 'kundli', 'vastu', 'horoscope', 'consultation'],
    offerings: ['kundli analysis', 'vastu consultation', 'horoscope reading', 'gemstone advice']
  }
]

export interface ResolvedBusinessType {
  archetypeId: string
  label: string
  category: string
  subcategory: string
  record?: BusinessTypeRecord
  source: 'requirement' | 'record' | 'archetype' | 'taxonomy'
  confidence: number
  score: number
  matchedKeywords: string[]
}

export interface BusinessTypeInput {
  name?: string | null
  category?: string | null
  subcategory?: string | null
  tags?: string | null
  description?: string | null
  requirement?: string | null
}

export function normalizeBusinessText(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'our', 'your', 'from', 'this', 'that', 'have', 'has',
  'are', 'was', 'will', 'can', 'all', 'new', 'best', 'good', 'quality', 'service',
  'services', 'shop', 'store', 'centre', 'center', 'business', 'company', 'local',
  'india', 'indian', 'near', 'website', 'site', 'online', 'page', 'about', 'contact'
])

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const PHRASE_PATTERNS = new Map<string, RegExp>()

/** Whole-word/phrase match with a plural tolerance, cached for speed. */
export function phraseHit(haystack: string, keyword: string): boolean {
  if (!haystack || !keyword) return false
  const text = ` ${haystack} `
  const key = keyword.toLowerCase()
  if (key.includes(' ')) return text.includes(` ${key} `)
  let pattern = PHRASE_PATTERNS.get(key)
  if (!pattern) {
    pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(key)}(s|es)?([^a-z0-9]|$)`, 'i')
    PHRASE_PATTERNS.set(key, pattern)
  }
  return pattern.test(haystack)
}

/** Capped Levenshtein distance for typo-tolerant keyword matching. */
function editDistanceAtMost(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false
  const rows = a.length + 1
  const cols = b.length + 1
  let prev = new Array<number>(cols)
  let curr = new Array<number>(cols)
  for (let j = 0; j < cols; j++) prev[j] = j
  for (let i = 1; i < rows; i++) {
    curr[0] = i
    let rowMin = curr[0]
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
      if (curr[j] < rowMin) rowMin = curr[j]
    }
    if (rowMin > max) return false
    const swap = prev
    prev = curr
    curr = swap
  }
  return prev[cols - 1] <= max
}

function fuzzyPhraseHit(haystack: string, keyword: string): boolean {
  if (!haystack || !keyword) return false
  const tokens = haystack.split(' ').filter((token) => token.length >= 4 && !STOP_WORDS.has(token))
  if (tokens.length === 0) return false
  const keyTokens = keyword.split(' ').filter(Boolean)
  if (keyTokens.length === 0) return false
  // Only fuzzy-match single distinctive words; multi-word phrases stay exact.
  if (keyTokens.length > 1) return false
  const key = keyTokens[0]
  if (key.length < 5) return false
  const max = key.length >= 8 ? 2 : 1
  return tokens.some((token) => token[0] === key[0] && editDistanceAtMost(token, key, max))
}

const RECORD_WEIGHTS = {
  name: 1,
  requirement: 1,
  subcategory: 0.8,
  tags: 0.45,
  description: 0.3
}

const MATCH_CACHE = new Map<string, { result: ResolvedBusinessType | null; at: number }>()
const MAX_CACHE = 300

function cacheGet(key: string): ResolvedBusinessType | null | undefined {
  const hit = MATCH_CACHE.get(key)
  if (!hit) return undefined
  return hit.result
}

function cacheSet(key: string, result: ResolvedBusinessType | null): void {
  if (MATCH_CACHE.size >= MAX_CACHE) {
    const oldest = MATCH_CACHE.keys().next().value
    if (oldest !== undefined) MATCH_CACHE.delete(oldest)
  }
  MATCH_CACHE.set(key, { result, at: Date.now() })
}

interface RecordScore {
  record: BusinessTypeRecord
  score: number
  matchedKeywords: string[]
}

function scoreRecord(record: BusinessTypeRecord, fields: Record<string, string>): RecordScore {
  let score = 0
  const matched: string[] = []
  for (const keyword of record.keywords) {
    const key = keyword.toLowerCase()
    const weight = key.includes(' ') ? 1.35 : 1
    let hits = 0
    let fuzzy = false
    for (const [field, value] of Object.entries(fields)) {
      if (!value) continue
      if (phraseHit(value, key)) {
        hits += (RECORD_WEIGHTS[field as keyof typeof RECORD_WEIGHTS] ?? 0.3) * weight
      } else if ((field === 'name' || field === 'requirement') && fuzzyPhraseHit(value, key)) {
        hits += 0.45 * weight
        fuzzy = true
      }
    }
    if (hits > 0) {
      score += hits
      matched.push(fuzzy && !phraseHit(fields.name || '', key) && !phraseHit(fields.requirement || '', key) ? `${key}~` : key)
    }
  }
  return { record, score, matchedKeywords: matched }
}

function bestRecordMatch(fields: Record<string, string>): RecordScore | null {
  let best: RecordScore | null = null
  for (const record of CURATED_BUSINESS_TYPES) {
    const result = scoreRecord(record, fields)
    if (result.score <= 0) continue
    if (!best || result.score > best.score) best = result
  }
  return best
}

// Taxonomy fallback: every category and subcategory from the unified
// marketplace directory becomes searchable (86 categories, 2,400+ subcats).
interface TaxonomyEntry {
  category: string
  subcategory: string
  subNorm: string
  subTokens: string[]
  catNorm: string
}

let TAXONOMY_INDEX: TaxonomyEntry[] | null = null

function taxonomyIndex(): TaxonomyEntry[] {
  if (TAXONOMY_INDEX) return TAXONOMY_INDEX
  const entries: TaxonomyEntry[] = []
  for (const category of MARKETPLACE_CATEGORIES) {
    const catNorm = normalizeBusinessText(category.name)
    for (const subcategory of category.subcategories) {
      const subNorm = normalizeBusinessText(subcategory)
      if (!subNorm) continue
      entries.push({
        category: category.name,
        subcategory,
        subNorm,
        subTokens: subNorm.split(' ').filter((token) => token.length >= 3 && !STOP_WORDS.has(token)),
        catNorm
      })
    }
  }
  TAXONOMY_INDEX = entries
  return entries
}

const TAXONOMY_CACHE = new Map<string, { category: string; subcategory: string; score: number } | null>()

/** Finds the closest taxonomy category/subcategory from a free-form phrase. */
export function matchMarketplaceTaxonomy(text: string): { category: string; subcategory: string; score: number } | null {
  const norm = normalizeBusinessText(text)
  if (!norm) return null
  if (TAXONOMY_CACHE.has(norm)) return TAXONOMY_CACHE.get(norm) || null
  const padded = ` ${norm} `
  const tokens = new Set(norm.split(' ').filter((token) => token.length >= 3 && !STOP_WORDS.has(token)))
  let best: { category: string; subcategory: string; score: number } | null = null
  for (const entry of taxonomyIndex()) {
    let score = 0
    if (padded.includes(` ${entry.subNorm} `)) {
      score = 12 + Math.min(entry.subNorm.split(' ').length, 4)
    } else if (padded.includes(` ${entry.catNorm} `)) {
      score = 6
    } else if (entry.subTokens.length >= 2) {
      const overlap = entry.subTokens.reduce((sum, token) => sum + (tokens.has(token) ? 1 : 0), 0)
      if (overlap >= 2 && overlap / entry.subTokens.length >= 0.6) {
        score = 4 + overlap
      }
    } else if (entry.subTokens.length === 1 && entry.subTokens[0].length >= 6) {
      if (tokens.has(entry.subTokens[0])) score = 5
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { category: entry.category, subcategory: entry.subcategory, score }
    }
  }
  if (TAXONOMY_CACHE.size > MAX_CACHE) TAXONOMY_CACHE.clear()
  TAXONOMY_CACHE.set(norm, best)
  return best
}

/**
 * Resolves the trade from a name, category, requirement brief or all of them.
 * Requirement briefs win when present (they are the provider's explicit
 * intent), then specific curated business types, then archetype keywords and
 * finally the directory taxonomy.
 */
export function resolveBusinessType(input: BusinessTypeInput): ResolvedBusinessType | null {
  const requirement = normalizeBusinessText(input.requirement)
  const name = normalizeBusinessText(input.name)
  const category = normalizeBusinessText(input.category)
  const subcategory = normalizeBusinessText(input.subcategory)
  const tags = normalizeBusinessText(input.tags)
  const description = normalizeBusinessText(input.description)
  const cacheKey = [requirement, name, category, subcategory, tags, description].join('|')
  const cached = cacheGet(cacheKey)
  if (cached !== undefined) return cached

  const fields = { name, requirement, subcategory, tags, description }
  const recordMatch = bestRecordMatch(fields)
  const reqMatch = requirement ? detectRequirementArchetype(requirement) : null

  let resolved: ResolvedBusinessType | null = null

  if (reqMatch) {
    // A strong curated-type hit (two trade phrases, or name + brief) is more
    // specific than the broad archetype: e.g. "old age home" is in the NGO
    // playbook vocabulary but is a healthcare business, not a charity.
    const specific =
      recordMatch && recordMatch.score >= 1 &&
      (recordMatch.record.archetype === reqMatch.id ||
        recordMatch.record.category.toLowerCase() === reqMatch.category.toLowerCase() ||
        recordMatch.score >= 2.5)
        ? recordMatch
        : null
    resolved = {
      archetypeId: specific?.record.archetype || reqMatch.id,
      label: specific?.record.label || reqMatch.label,
      category: specific?.record.category || reqMatch.category,
      subcategory: specific?.record.subcategory || '',
      ...(specific?.record ? { record: specific.record } : {}),
      source: 'requirement',
      confidence: Math.min(0.98, 0.78 + Math.min(reqMatch.score, 30) / 150),
      score: reqMatch.score + (specific?.score || 0),
      matchedKeywords: specific?.matchedKeywords || []
    }
  } else if (recordMatch && recordMatch.score >= 1) {
    const record = recordMatch.record
    resolved = {
      archetypeId: record.archetype,
      label: record.label,
      category: record.category,
      subcategory: record.subcategory,
      record,
      source: 'record',
      confidence: Math.min(0.96, 0.68 + recordMatch.score / 25),
      score: recordMatch.score,
      matchedKeywords: recordMatch.matchedKeywords
    }
  } else {
    const nameKey = [name, subcategory].filter(Boolean).join(' ')
    const nameArchetype = nameKey ? detectRequirementArchetype(nameKey) : null
    if (nameArchetype) {
      resolved = {
        archetypeId: nameArchetype.id,
        label: nameArchetype.label,
        category: nameArchetype.category,
        subcategory: '',
        source: 'archetype',
        confidence: Math.min(0.9, 0.64 + Math.min(nameArchetype.score, 30) / 150),
        score: nameArchetype.score,
        matchedKeywords: []
      }
    } else {
      const tax = matchMarketplaceTaxonomy([name, subcategory].filter(Boolean).join(' '))
      if (tax) {
        const direction = directBusinessWebsite({
          name: input.name,
          category: tax.category,
          subcategory: tax.subcategory,
          requirement: input.requirement
        })
        resolved = {
          archetypeId: direction.archetypeId,
          label: tax.subcategory,
          category: tax.category,
          subcategory: tax.subcategory,
          source: 'taxonomy',
          confidence: Math.min(0.86, 0.6 + tax.score / 40),
          score: tax.score,
          matchedKeywords: []
        }
      }
    }
  }

  cacheSet(cacheKey, resolved)
  return resolved
}

/** Search the curated business type directory (useful for autocomplete/tests). */
export function searchBusinessTypes(query: string, limit = 8): BusinessTypeRecord[] {
  const norm = normalizeBusinessText(query)
  if (!norm) return []
  const fields = { name: norm, requirement: norm, subcategory: '', tags: '', description: '' }
  const ranked = CURATED_BUSINESS_TYPES
    .map((record) => scoreRecord(record, fields))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.record.label.localeCompare(b.record.label))
  return ranked.slice(0, limit).map((row) => row.record)
}

/** Total businesses/options known to the offline AI database. */
export function businessDatabaseStats() {
  const taxonomySubcategories = MARKETPLACE_CATEGORIES.reduce((sum, category) => sum + category.subcategories.length, 0)
  return {
    curatedBusinessTypes: CURATED_BUSINESS_TYPES.length,
    archetypes: businessArchetypeCount(),
    marketplaceCategories: MARKETPLACE_CATEGORIES.length,
    marketplaceSubcategories: taxonomySubcategories
  }
}

function businessArchetypeCount(): number {
  return BUSINESS_ARCHETYPES.length
}

/** Curated records that belong to a marketplace category, in directory order. */
export function recordsForCategory(category: string | null | undefined): BusinessTypeRecord[] {
  const key = normalizeBusinessText(category)
  if (!key) return []
  return CURATED_BUSINESS_TYPES.filter((record) => normalizeBusinessText(record.category) === key)
}

/** Curated record that best represents a category when no name is typed yet. */
export function defaultRecordForCategory(category: string | null | undefined): BusinessTypeRecord | null {
  const list = recordsForCategory(category)
  return list[0] || null
}

/** Extra fallback: broad category display name for tags/descriptions. */
export function categoryDisplayName(category: string): string {
  return categoryInfo(category)?.name || category
}
