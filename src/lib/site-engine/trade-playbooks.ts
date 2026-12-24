// Trade-specific "advanced AI" playbooks for the built-in Design Director.
//
// Each archetype in ai-director.ts gets a richer layer of grounded content:
// trust points, a working process, FAQs, an announcement line and extra
// catalogue items that can be surfaced when the provider's subcategory, tags
// or description mention them. The copy is authored for the trade and filled
// with the real business fields by website-autocontent.ts — no network call,
// no invented awards, certifications, guarantees or prices beyond the sample
// catalogue the wizard already lets the provider edit.

export interface PlaybookPoint {
  title: string
  note: string
}

export interface PlaybookFaq {
  q: string
  a: string
}

export interface PlaybookOffering {
  name: string
  price: string
  details: string
  emoji: string
  /** Words that promote this item when they appear in subcategory/tags/name. */
  keywords: string[]
}

export interface TradePlaybook {
  announcement: string
  highlights: PlaybookPoint[]
  process: PlaybookPoint[]
  faq: PlaybookFaq[]
  extras: PlaybookOffering[]
  /** Extra recognition vocabulary merged into archetype scoring. */
  keywords?: string[]
}

const pt = (title: string, note: string): PlaybookPoint => ({ title, note })
const faq = (q: string, a: string): PlaybookFaq => ({ q, a })
const extra = (
  name: string,
  price: string,
  details: string,
  emoji: string,
  keywords: string[]
): PlaybookOffering => ({ name, price, details, emoji, keywords })

export const TRADE_PLAYBOOKS: Record<string, TradePlaybook> = {
  grocery: {
    announcement: 'Fresh groceries and daily essentials, sorted for your kitchen.',
    highlights: [
      pt('Stock checked daily', 'Shelves are refilled through the day so everyday items stay available.'),
      pt('Clear shelf pricing', 'Everyday staples are labelled clearly so the bill holds no surprises.'),
      pt('Easy list shopping', 'Call or message your list and the team checks the shelf for you.')
    ],
    process: [
      pt('Share your list', 'Send your grocery list on call or WhatsApp.'),
      pt('We check the shelf', 'We confirm brands, pack sizes and availability.'),
      pt('Collect or arrange delivery', 'Pick up in store or ask us about local delivery options.')
    ],
    faq: [
      faq('Do you have a particular brand or pack size?', 'Brands and sizes vary by stock. {contact} and we will check the shelf for you.'),
      faq('Can I keep my grocery list ready in advance?', 'Yes — share your list ahead of time and we will keep the available items ready for pickup.'),
      faq('How do I know today’s prices?', 'Call or message us with the items or drop in at the store; the counter confirms current rates.')
    ],
    extras: [
      extra('Fresh Vegetables 1kg', '₹60 onwards', 'Seasonal vegetables weighed fresh at the counter.', '🥬', ['vegetable', 'vegetables', 'sabzi', 'fresh produce', 'produce', 'fruits', 'fruit']),
      extra('Full Cream Milk 1L', '₹68', 'Chilled dairy packs rotated daily.', '🥛', ['milk', 'dairy', 'paneer', 'curd', 'ghee']),
      extra('Tea & Coffee Packs', '₹180 onwards', 'Everyday blends in popular pack sizes.', '☕', ['tea', 'coffee', 'beverages', 'snacks'])
    ],
    keywords: ['provision store', 'general store', 'super market', 'kirana store', 'fresh mart', 'daily essentials', 'ration shop', 'grocery store', 'mini mart', 'fruit shop', 'vegetable shop']
  },

  restaurant: {
    announcement: 'Freshly prepared plates and a table for every occasion.',
    highlights: [
      pt('Cooked to order', 'Dishes are prepared fresh once you place the order.'),
      pt('Menu with clear details', 'Dish descriptions help you pick spice, portion and sides.'),
      pt('Warm, attentive service', 'The team helps you choose and paces the meal comfortably.')
    ],
    process: [
      pt('Call or book a table', 'Share your time and group size, or ask about today’s dishes.'),
      pt('Order and share preferences', 'Tell us about spice level, allergies or celebration plans.'),
      pt('Dine in or pack', 'Eat at the restaurant or ask whether packing is available.')
    ],
    faq: [
      faq('Can I reserve a table for a group?', 'Yes — call ahead with your date, time and group size so a table can be arranged.'),
      faq('Do you have vegetarian or Jain options?', 'Menu options vary by kitchen. {contact} and we will tell you what is available today.'),
      faq('How do I check today’s specials?', '{contact} before you visit and the team will share what is fresh and available.')
    ],
    extras: [
      extra('Tandoori Platter', '₹420', 'Assorted kebabs with mint chutney and onions.', '🍢', ['tandoori', 'kebab', 'kebabs', 'north indian', 'mughlai']),
      extra('Masala Dosa', '₹140', 'Crisp dosa with potato masala and sambar.', '🥞', ['dosa', 'south indian', 'idli', 'udupi', 'veg']),
      extra('Veg Hakka Noodles', '₹210', 'Wok-tossed noodles with crunchy vegetables.', '🍜', ['chinese', 'noodles', 'manchurian', 'indo chinese', 'multi cuisine']),
      extra('Moong Dal Halwa', '₹180', 'Slow-cooked lentil halwa with pure ghee.', '🍮', ['sweet', 'dessert', 'halwa', 'mithai'])
    ],
    keywords: ['family restaurant', 'pure veg', 'biryani house', 'dhaba', 'fine dine', 'multi cuisine restaurant', 'veg restaurant', 'food corner', 'snack bar', 'seafood', 'kitchen']
  },

  'cafe-bakery': {
    announcement: 'Fresh brews and bakes through the day.',
    highlights: [
      pt('Small-batch baking', 'Cakes and savouries are baked in small runs for freshness.'),
      pt('Made-to-order drinks', 'Coffee and beverages are prepared fresh as ordered.'),
      pt('A space to pause', 'A comfortable counter for a quick coffee or a longer catch-up.')
    ],
    process: [
      pt('Pick your order', 'Choose a brew, bake or snack from the counter.'),
      pt('Tell us how you like it', 'Share sweetness, strength or flavour preferences.'),
      pt('Sit in or take away', 'Enjoy it at the cafe or ask for a takeaway pack.')
    ],
    faq: [
      faq('Do you make custom cakes?', 'Custom cake options depend on notice. {contact} with flavour, size and date and we will confirm.'),
      faq('Are eggless or sugar-free options available?', 'Ask at the counter for current eggless or sugar-free options that day.'),
      faq('Can I place a bulk order for an office or party?', 'Yes — share the item, quantity and pickup time in advance so it can be prepared properly.')
    ],
    extras: [
      extra('Filter Coffee', '₹90', 'Strong decoction with frothy milk in a traditional tumbler.', '☕', ['coffee', 'filter coffee', 'tea', 'brew']),
      extra('Paneer Puff', '₹90', 'Flaky puff stuffed with spiced paneer.', '🥐', ['puff', 'snack', 'savory', 'bake', 'bakery']),
      extra('Chocolate Brownie', '₹160', 'Fudgy centre with a crusty top, warmed on request.', '🍫', ['brownie', 'chocolate', 'dessert', 'cake']),
      extra('Eggless Cupcake', '₹120', 'Soft vanilla or chocolate cupcake with buttercream.', '🧁', ['cupcake', 'eggless', 'cake', 'birthday'])
    ],
    keywords: ['cafe', 'coffee shop', 'bakery', 'bakehouse', 'cake shop', 'patisserie', 'tea stall', 'juice bar', 'dessert parlour', 'cloud kitchen', 'sandwich']
  },

  sweets: {
    announcement: 'Fresh sweets, namkeen and celebration boxes made in small batches.',
    highlights: [
      pt('Made in small batches', 'Sweets are prepared in batches so the counter stays fresh.'),
      pt('Careful packing', 'Boxes and hampers are packed to travel safely.'),
      pt('Festive order support', 'The team helps plan quantities for festivals and gifting.')
    ],
    process: [
      pt('Choose sweets or a hamper', 'Tell us the occasion, weight and mix you need.'),
      pt('Confirm packing and date', 'We confirm the box, weight and pickup or delivery timing.'),
      pt('Pick up or get it delivered', 'Collect from the shop or ask about delivery in your area.')
    ],
    faq: [
      faq('How long do sweets stay fresh?', 'Shelf life depends on the sweet and milk content. We will tell you the best-before when you order.'),
      faq('Can I order gift boxes in bulk?', 'Yes — share quantity, weight and delivery date in advance for festive and corporate orders.'),
      faq('Are sugar-free sweets available?', 'Some varieties may be made sugar-free on request. {contact} to check before ordering.')
    ],
    extras: [
      extra('Besan Ladoo 500g', '₹320', 'Roasted gram flour, ghee and cardamom rolled fresh.', '🟡', ['ladoo', 'laddu', 'besan', 'festival', 'diwali']),
      extra('Kaju Barfi 250g', '₹420', 'Pure cashew fudge with a smooth finish.', '🍥', ['barfi', 'kaju', 'cashew', 'katli', 'dry fruit']),
      extra('Festive Gift Box', '₹1,100 onwards', 'Assorted mithai and dry fruits in a gift-ready box.', '🎁', ['gift', 'hamper', 'diwali', 'corporate', 'box', 'rakhi']),
      extra('Soan Papdi 500g', '₹220', 'Light, flaky squares with cardamom.', '🍬', ['soan', 'papdi', 'namkeen', 'snack'])
    ],
    keywords: ['sweet shop', 'mithai shop', 'halwai', 'sweet stall', 'namkeen shop', 'bakery sweets', 'bengali sweets', 'laddu', 'peda']
  },

  fashion: {
    announcement: 'Handpicked fabrics, made-to-order outfits and occasion styling.',
    highlights: [
      pt('Fabric-first selection', 'You see and feel the fabric before choosing a design.'),
      pt('Made-to-measure fit', 'Measurements and fitting are checked before finishing.'),
      pt('Occasion styling', 'The team helps match colour, drape and accessories.')
    ],
    process: [
      pt('Share your occasion and budget', 'Tell us the event, date and what you have in mind.'),
      pt('Pick fabric and style', 'Choose from ready pieces or design something custom.'),
      pt('Fitting and final finish', 'Trial, alterations and final handover are scheduled clearly.')
    ],
    faq: [
      faq('Do you stitch custom outfits?', 'Yes — bring measurements or visit for a fitting; timelines depend on the design and are confirmed before starting.'),
      faq('What fabrics do you stock?', 'Our range changes with the season. Tell us the occasion and budget and we will show suitable options.'),
      faq('Can I order for a wedding or festival?', 'Yes — share the date early so fabric, fitting and delivery can be planned comfortably.')
    ],
    extras: [
      extra('Cotton Kurta Piece', '₹890 onwards', 'Breathable cotton for daily and festive wear.', '👕', ['kurta', 'cotton', 'daily', 'men']),
      extra('Silk Dupatta', '₹1,450 onwards', 'Hand-finished border with matching tones.', '🧣', ['dupatta', 'silk', 'saree', 'sari', 'lehenga', 'women']),
      extra('Kids Ethnic Wear', '₹1,650 onwards', 'Festive sets sized for children.', '👧', ['kids', 'children', 'baby', 'boy', 'girl']),
      extra('Blouse Stitching', '₹750 onwards', 'Made-to-measure stitching with lining options.', '🧵', ['tailor', 'tailoring', 'stitching', 'blouse', 'alteration', 'boutique'])
    ],
    keywords: ['boutique', 'saree shop', 'sari shop', 'garment store', 'textile shop', 'tailor', 'tailoring', 'cloth store', 'fabric shop', 'lehenga', 'wedding wear', 'men wear', 'women wear', 'kids wear', 'fashion store']
  },

  jewellery: {
    announcement: 'Timeless jewellery, checked weights and pieces for every occasion.',
    highlights: [
      pt('Clear weight and purity details', 'Each piece is explained with its metal, weight and making details.'),
      pt('Try before you decide', 'Visits can be arranged so you can see pieces in person.'),
      pt('Care after purchase', 'Simple cleaning and polishing guidance comes with your piece.')
    ],
    process: [
      pt('Tell us the occasion and budget', 'Share whether it is daily wear, wedding or gifting.'),
      pt('See a curated selection', 'We show pieces that fit your brief and explain the details.'),
      pt('Confirm sizing and finish', 'Size, engraving or custom adjustments are agreed before delivery.')
    ],
    faq: [
      faq('Do you offer ring sizing?', 'Sizing and resizing depend on the design. {contact} with your size and we will explain the timeline and charges.'),
      faq('Is the jewellery hallmarked?', 'Ask to see the hallmark and purchase details for each piece before you decide.'),
      faq('Can I visit to try pieces before buying?', 'Yes — arrange a visit ahead so the pieces you want are kept ready.')
    ],
    extras: [
      extra('Gold Chain', '₹32,000 onwards', 'Classic link chain in hallmarked gold.', '📿', ['gold', 'chain', 'men', 'daily']),
      extra('Kundan Necklace Set', '₹6,500 onwards', 'Traditional set with matching earrings.', '💎', ['kundan', 'necklace', 'set', 'wedding', 'bridal', 'imitation']),
      extra('Silver Pooja Set', '₹2,800', 'Silver thali, diya and bell for daily rituals.', '🪔', ['silver', 'pooja', 'puja', 'gift', 'utensils']),
      extra('Mangalsutra', '₹22,000 onwards', 'Traditional design with a modern lightweight chain.', '📿', ['mangalsutra', 'bridal', 'marriage', 'chain'])
    ],
    keywords: ['jewellery shop', 'jewelry shop', 'jeweller', 'goldsmith', 'silver jewellery', 'gold shop', 'diamond shop', 'bridal jewellery', 'artificial jewellery', 'imitation jewellery', 'bangles', 'ornaments']
  },

  'beauty-salon': {
    announcement: 'Expert beauty care in a calm studio, with appointments that run on time.',
    highlights: [
      pt('Sanitised tools and fresh linen', 'Tools are cleaned and fresh towels are used for each guest.'),
      pt('Consultation before service', 'The stylist understands your hair, skin and goal before starting.'),
      pt('Patch tests where needed', 'Colour and chemical services follow a patch-test check when required.')
    ],
    process: [
      pt('Book your slot', 'Call or message for the service, stylist and preferred time.'),
      pt('Quick consultation', 'Discuss the look, skin or hair history and expected result.'),
      pt('Service and aftercare', 'Get the service done and simple at-home care tips.')
    ],
    faq: [
      faq('Do you take walk-ins?', 'Walk-ins depend on availability. {contact} to check the next free slot and avoid a wait.'),
      faq('Is a patch test needed for hair colour or makeup?', 'Colour and chemical services may need a patch test 24–48 hours before. Ask us when booking.'),
      faq('Can you do bridal or party makeup at home?', 'Home service depends on location and date. Share your wedding or event date and we will confirm availability.')
    ],
    extras: [
      extra('Detan Facial', '₹2,000 onwards', 'Deep clean-up with massage and a cooling pack.', '✨', ['facial', 'skin', 'clean up', 'detan', 'glow']),
      extra('Full Arms & Legs Waxing', '₹1,200', 'Smooth finish with soothing after-care.', '🌸', ['waxing', 'wax', 'threading', 'grooming']),
      extra('Global Hair Colour', '₹3,500 onwards', 'Ammonia-free options with gloss finish.', '🎨', ['hair colour', 'hair color', 'colour', 'highlights', 'keratin', 'smoothening']),
      extra('Bridal Hair Styling', '₹2,500 onwards', 'Trial, bun or open styling with accessories.', '👰', ['bridal', 'makeup', 'hair styling', 'party makeup'])
    ],
    keywords: ['salon', 'beauty parlour', 'beauty parlor', 'unisex salon', 'family salon', 'makeup artist', 'hair studio', 'nail studio', 'spa salon', 'grooming', 'barber', 'hairdresser', 'threading', 'waxing']
  },

  'spa-wellness': {
    announcement: 'A calmer pace, expert hands and sessions planned around how you feel.',
    highlights: [
      pt('Therapist consultation', 'Pressure, focus areas and comfort are discussed before the session.'),
      pt('Calm, private space', 'Sessions run in quiet rooms with clean, fresh linen.'),
      pt('Simple aftercare', 'Easy post-session guidance helps the benefits last longer.')
    ],
    process: [
      pt('Share what you need', 'Tell us about stress, soreness, posture or relaxation goals.'),
      pt('Therapist suggests a session', 'Pick a therapy, duration and pressure level that suits you.'),
      pt('Relax and follow aftercare', 'Enjoy the session and take simple at-home precautions.')
    ],
    faq: [
      faq('Which therapy suits me?', 'Tell us about your goals, soreness or stress and our team will suggest a suitable session.'),
      faq('Do I need to book ahead?', 'Appointments are recommended, especially on weekends. {contact} to check availability.'),
      faq('What should I do after a massage?', 'Drink water, rest if you can, and tell your therapist about any discomfort so the next session can be adjusted.')
    ],
    extras: [
      extra('Head & Shoulder Massage', '₹799', '20-minute de-stress session for neck and shoulders.', '💆', ['massage', 'head', 'stress', 'relax']),
      extra('Deep Tissue Therapy', '₹2,200', 'Firm pressure for tight muscles and knots.', '💪', ['deep tissue', 'sports', 'pain', 'body massage']),
      extra('Foot Reflexology', '₹999', 'Pressure-point therapy for tired feet.', '🦶', ['reflexology', 'foot', 'feet', 'pedicure']),
      extra('Couple Spa Ritual', '₹4,500 onwards', 'Side-by-side massage with a shared relaxation session.', '🕯️', ['couple', 'romantic', 'package', 'spa'])
    ],
    keywords: ['spa', 'massage centre', 'massage center', 'ayurveda', 'wellness centre', 'wellness center', 'yoga studio', 'meditation', 'naturopathy', 'aroma therapy', 'therapy', 'panchakarma']
  },

  'gym-fitness': {
    announcement: 'Strong coaching, focused sessions and a room built for progress.',
    highlights: [
      pt('Goal-first assessment', 'Your starting level and goal are checked before a plan is set.'),
      pt('Form coaching', 'Trainers watch technique so you train safely and effectively.'),
      pt('Progress tracking', 'Regular check-ins keep strength, stamina and consistency on track.')
    ],
    process: [
      pt('Book a walkthrough', 'See the floor, timings and batches before joining.'),
      pt('Fitness assessment', 'Share your history, goal and schedule with a trainer.'),
      pt('Start a plan you can follow', 'Pick a batch or personal training slot and begin.')
    ],
    faq: [
      faq('Do you offer trial sessions?', 'Trial or day-pass options vary. {contact} and ask for the current option.'),
      faq('Is a diet plan included?', 'Basic guidance usually comes with training; detailed nutrition plans depend on your package and trainer.'),
      faq('Can beginners join?', 'Yes — sessions are scaled to your starting level. Tell the trainer about injuries or medical conditions first.')
    ],
    extras: [
      extra('Personal Training 12 Sessions', '₹8,000', 'One-to-one coaching with a written progress plan.', '🏋️', ['personal training', 'trainer', 'pt']),
      extra('Zumba & Dance Fitness', '₹1,500/month', 'High-energy group sessions on fixed days.', '💃', ['zumba', 'dance', 'aerobics', 'cardio']),
      extra('CrossFit & Strength Batch', '₹2,500/month', 'Functional lifts and conditioning in small groups.', '🤸', ['crossfit', 'cross fit', 'strength', 'hiit', 'powerlifting']),
      extra('Sports Conditioning', '₹3,000/month', 'Sport-specific speed, mobility and endurance work.', '🏅', ['sports', 'cricket', 'football', 'athlete', 'swimming'])
    ],
    keywords: ['gym', 'fitness studio', 'fitness club', 'gymnasium', 'aerobics', 'zumba', 'crossfit', 'martial arts', 'swimming coaching', 'sports academy', 'weight loss', 'personal trainer']
  },

  doctors: {
    announcement: 'Clear consultations, careful diagnosis and appointments that respect your time.',
    highlights: [
      pt('Time for your questions', 'Consultations leave room to explain symptoms and concerns.'),
      pt('Clear next steps', 'Diagnosis, tests and follow-up are explained in plain language.'),
      pt('Organised records', 'Prescriptions and reports are kept ready for your next visit.')
    ],
    process: [
      pt('Book an appointment', 'Call or message to confirm the doctor’s timing and slot.'),
      pt('Share symptoms and history', 'Bring reports and current medicines for a complete picture.'),
      pt('Get a plan and follow-up', 'Understand the treatment and when to review.')
    ],
    faq: [
      faq('Do I need an appointment?', 'Appointments help reduce waiting time. {contact} to confirm the doctor’s OPD timing.'),
      faq('What should I bring to my visit?', 'Carry previous prescriptions, test reports and a list of current medicines.'),
      faq('Do you offer home visits?', 'Home-visit availability depends on the doctor and location. {contact} to check.')
    ],
    extras: [
      extra('Specialist Consultation', '₹800', 'Focused review with a specialist doctor.', '🩺', ['specialist', 'dental', 'dentist', 'skin', 'derma', 'ortho', 'child', 'pediatric', 'gynae']),
      extra('Basic Health Screening', '₹899', 'Common blood and vitals panel with report review.', '🧪', ['health checkup', 'diagnostic', 'lab', 'blood test', 'screening']),
      extra('ECG & Vitals Check', '₹600', 'Quick heart tracing and vitals assessment.', '❤️', ['ecg', 'heart', 'cardio', 'chest']),
      extra('Diet & Lifestyle Review', '₹1,000', 'Practical diet guidance for long-term health.', '🥗', ['diet', 'nutrition', 'weight', 'diabetes', 'lifestyle'])
    ],
    keywords: ['clinic', 'doctor', 'hospital', 'dental clinic', 'dentist', 'diagnostic centre', 'diagnostic center', 'pathology lab', 'physiotherapist', 'pediatrician', 'dermatologist', 'gynaecologist', 'gynecologist', 'orthopedic', 'eye clinic', 'ent clinic', 'general physician', 'health checkup', 'vaccination centre']
  },

  pharmacy: {
    announcement: 'Genuine medicines, batched stock checks and quick counter help.',
    highlights: [
      pt('Batch-checked stock', 'Medicines are stored properly and checked against batch details.'),
      pt('Pharmacist guidance', 'Dosage and prescription details are explained at the counter.'),
      pt('Quick reorder help', 'Share your repeat prescription and staff confirm availability.')
    ],
    process: [
      pt('Share your prescription', 'Send or bring the prescription with the medicine names.'),
      pt('We confirm availability', 'Staff check stock, strength and price for you.'),
      pt('Collect or ask for delivery', 'Pick up at the counter or ask about local delivery.')
    ],
    faq: [
      faq('Do you deliver medicines?', 'Home delivery depends on your area and stock. {contact} with your prescription and address to confirm.'),
      faq('Can I get a refill without the box?', 'Bring your prescription or the medicine name, strength and brand; the pharmacist will check options.'),
      faq('Do you keep medical equipment?', 'Ask at the counter for braces, nebulizers, gloves and other supplies; stock varies.')
    ],
    extras: [
      extra('Ayurvedic & Immunity Range', '₹199 onwards', 'Chyawanprash, kadha mixes and daily wellness packs.', '🌿', ['ayurvedic', 'herbal', 'immunity', 'wellness']),
      extra('Baby Care Products', '₹149 onwards', 'Formula, diapers, lotions and feeding accessories.', '🍼', ['baby', 'infant', 'pediatric', 'mother care']),
      extra('Diabetic Care Range', '₹399 onwards', 'Glucose strips, monitor and sugar-free essentials.', '🩸', ['diabetes', 'diabetic', 'glucose', 'sugar', 'bp', 'monitor']),
      extra('First Aid & Dressing', '₹99 onwards', 'Bandages, antiseptics, cotton and basic first-aid items.', '🩹', ['first aid', 'surgical', 'dressing', 'equipment', 'surgicals'])
    ],
    keywords: ['pharmacy', 'chemist', 'medical store', 'medicals', 'drugstore', 'medical shop', 'medicine shop', 'surgical store', 'medical equipment']
  },

  'home-services': {
    announcement: 'Reliable repairs and installations, explained before the work starts.',
    highlights: [
      pt('Scope agreed before work', 'The issue, work needed and estimate are discussed first.'),
      pt('Experienced technicians', 'Technicians arrive with the right tools for the job.'),
      pt('Clean-up after the job', 'Work areas are tidied and the fix is checked with you.')
    ],
    process: [
      pt('Tell us the problem', 'Share the appliance, fixture or fault on call or WhatsApp.'),
      pt('Get an estimate and slot', 'We confirm visit charges, parts and the best time slot.'),
      pt('Work done and checked', 'The technician completes the job and tests it with you.')
    ],
    faq: [
      faq('Do you charge a visit fee?', 'Visit and inspection charges depend on the service and distance. Confirm the amount before the technician starts.'),
      faq('Is spare-parts cost included in the quote?', 'Ask for parts and labour to be listed separately so there are no surprises.'),
      faq('Do you offer emergency visits?', 'Emergency availability changes daily. {contact} and we will tell you the earliest slot.')
    ],
    extras: [
      extra('Geyser Repair & Installation', '₹399 onwards', 'Mounting, inlet checks and thermostat repairs.', '🚿', ['geyser', 'water heater', 'bathroom']),
      extra('Fan & Light Fitting', '₹249 onwards', 'Ceiling fan, tube light and switchboard fixes.', '💡', ['fan', 'light', 'switch', 'wiring', 'electrician']),
      extra('Drain & Tap Unclogging', '₹499 onwards', 'Blocked sinks, basins and bathroom drains.', '🚰', ['tap', 'leak', 'drain', 'pipe', 'plumbing', 'plumber']),
      extra('Water Purifier Service', '₹699 onwards', 'Filter replacement and machine cleaning.', '💧', ['ro', 'purifier', 'water filter', 'service'])
    ],
    keywords: ['plumber', 'plumbing', 'electrician', 'electrical work', 'carpenter', 'carpentry', 'painter', 'painting service', 'pest control', 'ac repair', 'ac service', 'appliance repair', 'washing machine repair', 'refrigerator repair', 'ro service', 'sofa cleaning', 'home service', 'technician', 'handyman']
  },

  'interior-design': {
    announcement: 'Thoughtful spaces, honest materials and finishing that holds up.',
    highlights: [
      pt('Design before execution', 'Layouts and 3D visuals are reviewed before material work starts.'),
      pt('Budget-wise material options', 'Finishes are suggested across price ranges with trade-offs explained.'),
      pt('Site coordination', 'A single point of contact keeps carpentry, electrical and finishing aligned.')
    ],
    process: [
      pt('Share space and lifestyle', 'Tell us the rooms, family size and how you use them.'),
      pt('Layout and 3D concept', 'Review the plan, storage and visual direction.'),
      pt('Materials, costing and execution', 'Freeze materials, timeline and stage-wise payments.')
    ],
    faq: [
      faq('How long does a full home interior take?', 'Timeline depends on scope, site readiness and material selection. Ask for a stage-wise schedule with your quote.'),
      faq('Can you work with my existing furniture?', 'Yes — share photos and measurements and the design can incorporate pieces worth keeping.'),
      faq('Do you handle carpentry and electrical work?', 'Turnkey projects usually include civil, electrical and carpentry coordination; the exact scope is written in the quote.')
    ],
    extras: [
      extra('TV Unit Design', '₹28,000 onwards', 'Wall-mounted unit with storage and cable routing.', '📺', ['tv unit', 'living room', 'entertainment']),
      extra('Pooja Unit', '₹35,000 onwards', 'Compact prayer space with traditional detailing.', '🪔', ['pooja', 'puja', 'mandir', 'temple']),
      extra('Modular Wardrobe', '₹55,000 onwards', 'Sliding or swing storage fitted to the room.', '🚪', ['wardrobe', 'storage', 'bedroom', 'almirah']),
      extra('False Ceiling & Lighting', '₹70/sq ft onwards', 'Layered lighting with clean ceiling lines.', '💡', ['ceiling', 'false ceiling', 'lighting', 'lamp'])
    ],
    keywords: ['interior designer', 'interior design', 'architect', 'renovation', 'modular kitchen', 'wardrobe', 'false ceiling', 'home decorator', 'turnkey interior', 'office interior', '3d design', 'home interior']
  },

  'construction-materials': {
    announcement: 'Site-ready materials, clear specifications and dependable supply.',
    highlights: [
      pt('Specs and grades in writing', 'Brand, grade and quantity are confirmed on the order.'),
      pt('Batch traceability', 'Ask for batch or test details along with the invoice.'),
      pt('Dispatch coordination', 'Delivery schedules are planned around your site work.')
    ],
    process: [
      pt('Share the BOQ', 'Send the item list, grades, quantities and site location.'),
      pt('Quote with clear brands and rates', 'We confirm availability, transport and payment terms.'),
      pt('Scheduled dispatch', 'Material is loaded and tracked to the site as agreed.')
    ],
    faq: [
      faq('Do you deliver in bulk to the site?', 'Yes, bulk dispatch can be arranged with the order. Share the site address, quantity and required date for a delivery schedule.'),
      faq('Can I get GST invoices and batch details?', 'Ask for the GST invoice and batch or test details at the time of order.'),
      faq('Do you give credit for ongoing projects?', 'Credit terms depend on the order and account history. Talk to us before dispatch.')
    ],
    extras: [
      extra('River Sand (per brass)', '₹5,200 onwards', 'Washed sand for plastering and concrete work.', '⛱️', ['sand', 'aggregate', 'aggregates', 'gravel', 'concrete']),
      extra('TMT Binding Wire', '₹85/kg', 'Soft annealed wire for reinforcement tying.', '🪢', ['steel', 'tmt', 'binding wire', 'rebar', 'iron']),
      extra('Wall Putty 40kg', '₹1,150 onwards', 'Smooth finish putty for interior and exterior walls.', '🪣', ['putty', 'paint', 'paints', 'wall care', 'emulsion']),
      extra('PVC & CPVC Pipes', '₹280 onwards', 'Plumbing pipes, bends and fittings in common sizes.', '🚿', ['pipe', 'pipes', 'pvc', 'cpvc', 'plumbing', 'sanitary', 'bathroom fittings'])
    ],
    keywords: ['construction material', 'building material', 'cement dealer', 'cement shop', 'steel dealer', 'tmt bars', 'bricks', 'sand supplier', 'tiles dealer', 'marble dealer', 'hardware shop', 'building supplies', 'plywood dealer', 'paints dealer', 'sanitary ware', 'fabrication', 'welding', 'contractor', 'civil contractor']
  },

  'real-estate': {
    announcement: 'Clear property options, verified details and visits that respect your time.',
    highlights: [
      pt('Details checked before listing', 'Owner, area and paperwork are reviewed as far as documents are shared.'),
      pt('Plain-language guidance', 'Charges, timelines and documents are explained upfront.'),
      pt('Visits at your convenience', 'Site visits are scheduled around your work hours.')
    ],
    process: [
      pt('Share budget and area', 'Tell us the requirement, timeline and must-haves.'),
      pt('Shortlist matching options', 'We share properties that genuinely fit the brief.'),
      pt('Visit, negotiate and close', 'Inspect, discuss terms and complete the paperwork.')
    ],
    faq: [
      faq('Are the listed properties verified?', 'Documents are checked as far as shared by the owner or builder. Always verify the title and approvals before paying.'),
      faq('Do you charge buyers or tenants a fee?', 'Brokerage or service charges, if any, are explained upfront before the deal proceeds.'),
      faq('Can I get help with home loans?', 'We can help with paperwork and connect you to lenders, but sanction depends on the bank.')
    ],
    extras: [
      extra('1 BHK Rental', '₹12,000/month onwards', 'Compact home close to daily conveniences.', '🏢', ['rent', 'rental', '1 bhk', 'tenant', 'pg', 'hostel']),
      extra('3 BHK Apartment', '₹95 lakh onwards', 'Spacious family flat with parking and lift.', '🏠', ['flat', 'apartment', '3 bhk', '2 bhk', 'sale', 'residential']),
      extra('Commercial Shop for Rent', '₹25,000/month onwards', 'Main-road frontage with footfall.', '🏪', ['shop', 'commercial', 'office', 'showroom', 'warehouse']),
      extra('Residential Plot', '₹28 lakh onwards', 'Clear-title plot ready to build.', '📐', ['plot', 'land', 'site', 'builder', 'construction'])
    ],
    keywords: ['real estate', 'property dealer', 'property consultant', 'realtor', 'realty', 'flats for sale', 'apartments', 'house for rent', 'plot for sale', 'commercial property', 'office space', 'broker', 'builder', 'land']
  },

  automobile: {
    announcement: 'Straightforward vehicle care, clear job cards and work you can inspect.',
    highlights: [
      pt('Written job card', 'Work and estimate are recorded before the job begins.'),
      pt('Matched parts', 'Parts are sourced to match your vehicle, with options explained.'),
      pt('Road test before handover', 'The vehicle is checked and tested before you drive out.')
    ],
    process: [
      pt('Tell us the problem', 'Describe the noise, warning light or service due.'),
      pt('Inspection and estimate', 'We inspect and share a clear parts-plus-labour estimate.'),
      pt('Work done, tested and handed over', 'Approved work is completed, tested and explained to you.')
    ],
    faq: [
      faq('Can I get an estimate before work starts?', 'Yes — ask for a written estimate, including parts and labour, before approving the work.'),
      faq('Do you arrange pickup and drop?', 'Pickup and drop depends on location and workload. {contact} to check availability.'),
      faq('Do you work on all models?', 'Comfort with models varies by workshop. Share your make, model and year so we can confirm.')
    ],
    extras: [
      extra('Periodic Maintenance Service', '₹4,999 onwards', 'Oil change, filters, fluids and multi-point check.', '🛠️', ['service', 'oil change', 'servicing', 'maintenance', 'car service', 'bike service']),
      extra('Clutch Plate Replacement', '₹6,500 onwards', 'Clutch set and pressure plate with fitting.', '⚙️', ['clutch', 'gearbox', 'transmission', 'bike']),
      extra('Car AC Service', '₹1,999 onwards', 'Gas check, cooling coil cleaning and vent service.', '❄️', ['ac', 'air conditioning', 'cooling']),
      extra('Ceramic Coating', '₹7,999 onwards', 'Gloss protection with paint preparation.', '✨', ['detailing', 'polish', 'ceramic', 'washing', 'denting', 'painting'])
    ],
    keywords: ['car service', 'car repair', 'bike repair', 'bike service', 'auto repair', 'garage', 'motor workshop', 'tyre shop', 'tyres', 'wheel alignment', 'car showroom', 'bike showroom', 'spare parts', 'denting painting', 'car wash', 'auto service', 'two wheeler', 'vehicle service']
  },

  electronics: {
    announcement: 'Latest models, honest advice and setup that works from day one.',
    highlights: [
      pt('Live demo before you buy', 'Compare models on the floor with a clear explanation of specs.'),
      pt('Proper billing and warranty', 'Model and serial number are entered correctly on the invoice.'),
      pt('Setup guidance', 'Staff help with basic installation, pairing and first use.')
    ],
    process: [
      pt('Tell us your budget and use', 'Share the room size, usage and brand preference.'),
      pt('Compare the right models', 'We explain trade-offs plainly and show live pieces.'),
      pt('Buy and get it set up', 'Take delivery with fitting help and setup guidance.')
    ],
    faq: [
      faq('Do you offer installation and demo?', 'Installation and demo are available for most products, subject to brand policies. Confirmation is given at purchase.'),
      faq('What about warranty and replacement?', 'Warranty is as per the brand. Ask us to write the model, serial number and invoice properly so claims are easy.'),
      faq('Do you accept old devices in exchange?', 'Exchange value depends on the model’s condition and current schemes. Bring the device and bill if available.')
    ],
    extras: [
      extra('Inverter & Battery', '₹14,999 onwards', 'Sine-wave inverter with tubular battery options.', '🔋', ['inverter', 'battery', 'power backup', 'ups']),
      extra('Wireless Earbuds', '₹1,999 onwards', 'Portable audio with charging case and warranty.', '🎧', ['earbuds', 'headphones', 'speaker', 'audio', 'accessories']),
      extra('Home Theatre & Soundbar', '₹9,999 onwards', 'Room-filling sound with connection setup.', '🔊', ['soundbar', 'home theatre', 'speaker', 'music system']),
      extra('Air Purifier', '₹6,999 onwards', 'Filter options for bedrooms and living rooms.', '🌬️', ['purifier', 'air purifier', 'appliance', 'appliances', 'cooler', 'washing machine'])
    ],
    keywords: ['electronics', 'electronic store', 'mobile shop', 'mobile store', 'smartphone shop', 'laptop shop', 'computer shop', 'tv showroom', 'appliance store', 'home appliances', 'camera shop', 'cctv installation', 'gadget store', 'mobile repair', 'laptop repair']
  },

  'software-digital': {
    announcement: 'Practical digital systems, built around how your business actually works.',
    highlights: [
      pt('Scope agreed before development', 'Pages, features and timelines are written down before work starts.'),
      pt('Milestone-based delivery', 'Work is reviewed in stages so feedback lands early.'),
      pt('Handover and documentation', 'Accounts, code and basic docs are handed over at launch.')
    ],
    process: [
      pt('Discovery call', 'Share the business goal, audience and must-have features.'),
      pt('Proposal and timeline', 'Get a scope, milestone plan and fixed quote.'),
      pt('Build, review and launch', 'Review stages, test on devices and go live with support.')
    ],
    faq: [
      faq('How long does a website take?', 'A business website usually takes a few weeks once content and assets are ready; exact milestones are set in your proposal.'),
      faq('Will I own the code and accounts?', 'Ownership and account access should be written into the contract; ask for a handover at launch.'),
      faq('Do you provide hosting and support?', 'Hosting, AMC and retainer plans vary. Ask for a quote based on traffic and support needs.')
    ],
    extras: [
      extra('E-commerce Development', '₹65,000 onwards', 'Product catalogue, payments and order notifications.', '🛒', ['ecommerce', 'e-commerce', 'online store', 'marketplace', 'shopify']),
      extra('Google Ads & Local SEO', '₹20,000/month onwards', 'Campaign setup, keyword tracking and monthly reports.', '📈', ['seo', 'digital marketing', 'google ads', 'social media', 'marketing', 'ppc']),
      extra('Custom Web Application', '₹1,50,000 onwards', 'Dashboards, workflows and integrations for teams.', '💻', ['web app', 'software', 'erp', 'crm', 'saas', 'portal', 'dashboard']),
      extra('Email, Hosting & Security', '₹8,000 onwards', 'Domain email, SSL, backup and basic hardening.', '☁️', ['hosting', 'cloud', 'email', 'domain', 'server', 'cyber', 'maintenance'])
    ],
    keywords: ['software', 'software company', 'it company', 'it services', 'web development', 'website development', 'web design', 'app development', 'mobile app', 'digital marketing', 'seo services', 'social media marketing', 'erp software', 'crm software', 'cloud services', 'hosting', 'ui ux', 'digital agency']
  },

  'b2b-industrial': {
    announcement: 'Consistent supply, clear specifications and a team that answers.',
    highlights: [
      pt('Specs confirmed in writing', 'Grade, tolerance, material and finish are agreed before production.'),
      pt('Material traceability', 'Batch and test records are shared where applicable.'),
      pt('Dispatch updates', 'Production and logistics status are communicated till delivery.')
    ],
    process: [
      pt('Share drawings or sample', 'Send the specification, material grade and target quantity.'),
      pt('Quote with MOQ and lead time', 'Get pricing, tooling needs and a delivery schedule.'),
      pt('Produce, inspect and dispatch', 'Material is checked against the approved spec and shipped.')
    ],
    faq: [
      faq('What is the minimum order quantity?', 'MOQ depends on the item and whether it is standard or custom-made. Share the specification for a clear answer.'),
      faq('Can you make to a custom drawing?', 'Yes — send the drawing, tolerance and material grade so feasibility and tooling costs can be checked.'),
      faq('Do you ship outside India?', 'Export documentation and shipping can be arranged where applicable. Share the port and Incoterms for a quote.')
    ],
    extras: [
      extra('Injection Moulded Components', 'On request', 'Custom plastic parts made to drawing.', '🧩', ['plastic', 'moulded', 'molding', 'moulding', 'injection']),
      extra('Industrial Fasteners', '₹5/unit onwards', 'Bolts, nuts and washers in standard grades.', '🔩', ['fastener', 'fasteners', 'bolt', 'nuts', 'screws', 'hardware']),
      extra('Sheet Metal Enclosures', 'On request', 'Laser-cut panels with powder coating.', '🗄️', ['sheet metal', 'fabrication', 'enclosure', 'welding', 'metal']),
      extra('Electrical Control Panels', 'On request', 'Assembled panels wired and tested to spec.', '⚡', ['electrical', 'panel', 'control panel', 'machine', 'machinery'])
    ],
    keywords: ['supplier', 'distributor', 'wholesale', 'wholesaler', 'manufacturer', 'manufacturing', 'factory', 'industrial', 'machinery', 'machines', 'chemical', 'plastics', 'metal', 'exporter', 'importer', 'raw material', 'bulk supply', 'trading', 'trading company', 'oem', 'fasteners', 'moulding']
  },

  'packaging-printing': {
    announcement: 'Sharp print, dependable packaging and deadlines that hold.',
    highlights: [
      pt('Proof before full run', 'Digital or physical proofs are approved before bulk printing.'),
      pt('Material and finish checks', 'Board, paper and lamination are matched to the product use.'),
      pt('Batch quality check', 'Printed lots are checked for colour and cutting before dispatch.')
    ],
    process: [
      pt('Share size, quantity and artwork', 'Send the reference or ready file and delivery timeline.'),
      pt('Proof and approval', 'Review the proof, confirm material and lock the quantity.'),
      pt('Print, check and deliver', 'Production is checked and packed for pickup or delivery.')
    ],
    faq: [
      faq('What file formats do you accept?', 'Usually PDF, AI, CDR or high-resolution images. Send your artwork and we will confirm what is needed for print.'),
      faq('Can I see a sample before the full order?', 'Proof and sample options depend on the job. Ask for a digital proof or a physical sample before bulk printing.'),
      faq('What is the minimum order?', 'MOQ varies by product and printing method. Share the item and quantity for exact pricing.')
    ],
    extras: [
      extra('Visiting Cards (500 pcs)', '₹450 onwards', 'Matte, gloss or textured finish with custom design.', '💳', ['visiting card', 'visiting cards', 'business card', 'cards']),
      extra('Vinyl Banners & Flex', '₹30/sq ft onwards', 'Weather-ready banners with eyelets.', '📢', ['banner', 'banners', 'flex', 'signage', 'hoarding', 'standee']),
      extra('Packaging Boxes', '₹28/piece onwards', 'Custom printed corrugated boxes in bulk.', '📦', ['box', 'boxes', 'packaging', 'corrugated', 'carton', 'cartons']),
      extra('Product Labels & Stickers', '₹2/unit onwards', 'Durable labels in rolls or sheets.', '🏷️', ['label', 'labels', 'sticker', 'stickers', 'barcode'])
    ],
    keywords: ['packaging', 'packaging supplier', 'printing press', 'printing services', 'printing shop', 'digital printing', 'offset printing', 'flex printing', 'screen printing', 'corrugated boxes', 'label printing', 'stationery supplier', 'signage', 'brochure printing']
  },

  agriculture: {
    announcement: 'Season-ready inputs, practical field advice and stock for the farm.',
    highlights: [
      pt('Season-appropriate stock', 'Inputs are stocked ahead of sowing and spray seasons.'),
      pt('Usage guidance in simple words', 'Dosage, mixing and safety steps are explained at the counter.'),
      pt('Bulk farm supply', 'Quantities are packed for small holdings and larger farms.')
    ],
    process: [
      pt('Tell us the crop and stage', 'Share the crop, acreage and the issue you are seeing.'),
      pt('Pick the right input', 'We suggest products and quantities based on your need.'),
      pt('Collect or arrange delivery', 'Pick up at the store or ask about delivery to the farm.')
    ],
    faq: [
      faq('Which seed or fertilizer is right for my soil?', 'It depends on your soil test, crop and season. Share your last test report and we will suggest options.'),
      faq('Do you sell in bulk for farms?', 'Yes — bulk quantity pricing depends on the item and delivery location. {contact} with your requirement.'),
      faq('Are pesticides sold with usage guidance?', 'Inputs are sold with label directions. Read the label carefully and ask us for dosage support.')
    ],
    extras: [
      extra('Micronutrient Mix', '₹350 onwards', 'Balanced zinc, boron and secondary nutrients.', '🌱', ['micronutrient', 'nutrient', 'fertilizer', 'fertiliser', 'npk', 'urea']),
      extra('Bio-Fertilizer & Compost', '₹280 onwards', 'Organic soil conditioners for better root growth.', '🌿', ['organic', 'bio', 'compost', 'vermicompost', 'manure']),
      extra('Sprayer & Spare Parts', '₹1,299 onwards', 'Manual and battery sprayers with common spares.', '💦', ['sprayer', 'pump', 'spray', 'pesticide', 'pegs']),
      extra('Drip & Irrigation Fittings', '₹2,500/roll onwards', 'Laterals, emitters and connectors.', '💧', ['irrigation', 'drip', 'sprinkler', 'pump', 'pipe', 'water'])
    ],
    keywords: ['agriculture', 'agri', 'farmer', 'farm', 'seeds', 'seed shop', 'seed store', 'fertilizer', 'fertiliser', 'pesticide', 'pesticides', 'tractor', 'farm equipment', 'irrigation', 'nursery', 'plant nursery', 'garden', 'gardening', 'agro', 'kisan', 'crop']
  },

  logistics: {
    announcement: 'On-time movement, careful handling and a clear status at every step.',
    highlights: [
      pt('Clear quote upfront', 'Distance, vehicle, loading and tax components are explained.'),
      pt('Careful handling', 'Goods are checked and packed to suit the route.'),
      pt('Status on request', 'Pickup and delivery updates are shared with your contact.')
    ],
    process: [
      pt('Share pickup and drop', 'Tell us the route, material, weight and date.'),
      pt('Choose the vehicle and rate', 'Get a quote with inclusions and tentative timing.'),
      pt('Pickup, transit and delivery', 'Consignment moves with updates and a delivery confirmation.')
    ],
    faq: [
      faq('How is the transport cost calculated?', 'Cost depends on distance, vehicle type, load and any loading or toll charges. Share the route and material for a quote.'),
      faq('Is the consignment insured?', 'Transit insurance depends on the booking. Ask us to include it in the quote and keep the receipt safe.'),
      faq('Can I track my shipment?', 'Status updates are shared on phone or WhatsApp for booked shipments. Ask for the contact number to follow up.')
    ],
    extras: [
      extra('Mini Truck Hire', '₹1,800 onwards', 'Local shifting with driver and loading help.', '🛻', ['mini truck', 'tempo', 'local shifting', 'house shifting', 'movers']),
      extra('Two-Wheeler Courier', '₹250 onwards', 'Documents and small parcels across town.', '🛵', ['courier', 'parcel', 'bike courier', 'delivery']),
      extra('Full Truck Load', 'On request', 'Dedicated truck for bulk consignments.', '🚛', ['full truck', 'ftl', 'truck', 'cargo', 'freight', 'transport']),
      extra('Warehouse Storage', '₹4,000/month onwards', 'Short-term storage with stock updates.', '🏭', ['warehouse', 'storage', 'godown', 'warehousing'])
    ],
    keywords: ['transport', 'transport service', 'logistics', 'courier', 'courier service', 'packers', 'packers and movers', 'movers', 'cargo', 'shipping', 'taxi', 'fleet', 'warehouse', 'delivery service', 'parcel', 'freight', 'truck transport', 'house shifting']
  },

  education: {
    announcement: 'Clear teaching, small batches and step-by-step progress.',
    highlights: [
      pt('Small batches', 'Batches are kept small so students can ask questions.'),
      pt('Regular progress updates', 'Tests and parent updates show where the student stands.'),
      pt('Doubt-clearing time', 'Dedicated revision or doubt sessions support every topic.')
    ],
    process: [
      pt('Share the course and level', 'Tell us the class, subject or exam and current level.'),
      pt('Demo class and assessment', 'Attend a demo or level check and meet the teacher.'),
      pt('Join the batch and track progress', 'Get a schedule, study material and regular feedback.')
    ],
    faq: [
      faq('Do you offer a demo class?', 'Yes — most programmes begin with a demo or level test so you can see the teaching style.'),
      faq('Are classes online or offline?', 'Mode depends on the programme. Share the course and your schedule and we will confirm available batches.'),
      faq('How many students are in a batch?', 'Batch size is kept small so students can ask questions; ask us for the current size before joining.')
    ],
    extras: [
      extra('Spoken English Batch', '₹4,000 onwards', 'Grammar, fluency and interview practice.', '🗣️', ['spoken english', 'english speaking', 'ielts', 'communication', 'personality']),
      extra('School Tuition (Maths & Science)', '₹2,500/month', 'Board-aligned teaching with weekly tests.', '📐', ['tuition', 'maths', 'math', 'science', 'coaching', 'school']),
      extra('Music & Keyboard Classes', '₹3,000/month', 'Beginner to grade-level practical sessions.', '🎹', ['music', 'keyboard', 'guitar', 'singing', 'vocal', 'instrument']),
      extra('Dance & Art Classes', '₹1,800/month', 'Batch classes for children and adults.', '🎨', ['dance', 'art', 'craft', 'drawing', 'painting', 'hobby'])
    ],
    keywords: ['school', 'academy', 'coaching', 'coaching classes', 'tuition', 'tuition classes', 'institute', 'college', 'learning centre', 'play school', 'preschool', 'daycare', 'spoken english', 'ielts', 'coding class', 'computer classes', 'music class', 'dance class', 'art class', 'entrance coaching', 'neet', 'jee']
  },

  'travel-hotel': {
    announcement: 'Well-planned trips and stays with the details sorted before you ask.',
    highlights: [
      pt('Itinerary before payment', 'Day-wise plans and inclusions are shared for approval.'),
      pt('Clear inclusions and exclusions', 'What is covered is written down so budgets stay clear.'),
      pt('Support during the trip', 'A contact is available for bookings and on-trip changes.')
    ],
    process: [
      pt('Share destinations and dates', 'Tell us the travel month, budget and number of travellers.'),
      pt('Itinerary and quote', 'Review the plan, stays and inclusions before confirming.'),
      pt('Bookings and travel support', 'Get tickets, vouchers and a contact for the journey.')
    ],
    faq: [
      faq('Can you customise a package?', 'Yes — share dates, budget, number of travellers and pace, and a tailored itinerary can be prepared.'),
      faq('What is included in a package?', 'Inclusions and exclusions are listed in your quote, covering stay, transfers, sightseeing and taxes as applicable.'),
      faq('Do you help with visa or tickets?', 'Visa document support and ticket booking can be included for applicable destinations; embassy decisions remain outside our control.')
    ],
    extras: [
      extra('Weekend Getaway', '₹8,999 onwards', 'Two-night stay with breakfast and local sightseeing.', '🏞️', ['weekend', 'holiday', 'tour', 'package', 'domestic', 'short trip']),
      extra('Honeymoon Special', '₹32,000 onwards', 'Romantic stay, transfers and couple experiences.', '💞', ['honeymoon', 'couple', 'romantic', 'package']),
      extra('Pilgrimage Tour', '₹18,500 onwards', 'Comfortable travel with darshan and stay planning.', '🛕', ['pilgrimage', 'yatra', 'temple', 'dham', 'religious tour']),
      extra('Corporate Offsite', 'On request', 'Group travel, stay and meeting arrangements.', '💼', ['corporate', 'office', 'group tour', 'team outing', 'conference'])
    ],
    keywords: ['travel', 'travel agency', 'tour operator', 'tour packages', 'holiday package', 'trip', 'visa', 'visa assistance', 'flight booking', 'ticket booking', 'honeymoon', 'pilgrimage', 'yatra', 'travel company']
  },

  'hotel-stay': {
    announcement: 'Comfortable stays for family trips, work visits and celebrations.',
    highlights: [
      pt('Rooms checked before check-in', 'Housekeeping readies every room and shares amenities clearly.'),
      pt('Straightforward booking', 'Room type, tariff, taxes and check-in timing are confirmed.'),
      pt('Helpful front desk', 'The team assists with local travel, food and event needs.')
    ],
    process: [
      pt('Share dates and guests', 'Tell us the stay dates, number of guests and room preference.'),
      pt('Confirm room and rate', 'We share available rooms, inclusions and check-in details.'),
      pt('Check in and settle in', 'Complete a quick check-in and enjoy your stay.')
    ],
    faq: [
      faq('What are the check-in and check-out timings?', 'Timings depend on the property. Confirm at booking so your arrival and departure are planned.'),
      faq('Can I book a banquet or meeting hall?', 'Yes — hall availability depends on the date and guest count. Share your event details for a quote.'),
      faq('Is parking and Wi-Fi available?', 'Amenities vary by room and property. Ask us to confirm parking, Wi-Fi and breakfast before you book.')
    ],
    extras: [
      extra('Family Room', '₹3,900/night onwards', 'Extra bed space for parents with children.', '🛏️', ['family', 'extra bed', 'rooms', 'stay']),
      extra('Breakfast Add-on', '₹250/guest', 'Morning meal served at the in-house kitchen.', '🍳', ['breakfast', 'food', 'meal', 'restaurant']),
      extra('Airport or Station Transfer', 'On request', 'Pickup and drop arranged with the front desk.', '🚕', ['airport', 'pickup', 'drop', 'transfer', 'taxi']),
      extra('Banquet & Event Hall', 'On request', 'Space for birthdays, meetings and small functions.', '🎉', ['banquet', 'hall', 'wedding', 'event', 'party', 'conference', 'meeting'])
    ],
    keywords: ['hotel', 'hotels', 'resort', 'guest house', 'guesthouse', 'homestay', 'lodge', 'rooms', 'stay', 'accommodation', 'service apartment', 'banquet hall', 'banquet', 'wedding venue', 'convention']
  },

  'wedding-events': {
    announcement: 'Celebrations planned with a calm hand and an eye for the details.',
    highlights: [
      pt('One point of contact', 'A single coordinator keeps the family and vendors aligned.'),
      pt('Budget clarity', 'Vendor costs and inclusions are listed before booking.'),
      pt('Timeline and checklist', 'A working schedule keeps every ritual and task on track.')
    ],
    process: [
      pt('Share date, venue and guest count', 'Tell us the functions, location and budget range.'),
      pt('Concept and budget plan', 'Review decor, catering and coordination options.'),
      pt('Coordination through the event', 'The team manages vendors and the rundown on the day.')
    ],
    faq: [
      faq('Do you handle destination or outstation weddings?', 'Outstation projects depend on the team’s calendar and travel costs. Share dates and location early.'),
      faq('Can we hire only decor or catering?', 'Some services are available individually and some as packages. Ask for a modular quote.'),
      faq('How early should we book?', 'Popular dates fill months ahead. Check availability as soon as your date is fixed.')
    ],
    extras: [
      extra('Haldi & Mehendi Decor', '₹25,000 onwards', 'Fresh floral accents and seating for intimate functions.', '🌼', ['haldi', 'mehendi', 'mehndi', 'decor', 'decoration', 'flowers']),
      extra('Sangeet Stage & Lighting', '₹40,000 onwards', 'Stage backdrop with warm event lighting.', '🎶', ['sangeet', 'stage', 'lighting', 'dj', 'sound']),
      extra('Birthday Party Decor', '₹8,500 onwards', 'Theme balloons, backdrop and table setup.', '🎂', ['birthday', 'party', 'balloon', 'kids', 'anniversary']),
      extra('Event Anchor & DJ', 'On request', 'Hosting and music for reception or parties.', '🎤', ['anchor', 'mc', 'dj', 'sound', 'entertainment'])
    ],
    keywords: ['wedding', 'wedding planner', 'wedding planning', 'wedding planner', 'shaadi', 'marriage', 'destination wedding', 'event', 'event management', 'event planner', 'party planner', 'decorator', 'wedding decorator', 'caterer', 'catering', 'invitation', 'birthday party', 'mehendi', 'sangeet', 'dj', 'anchor', 'banquet', 'wedding card']
  },

  photography: {
    announcement: 'Honest frames, careful lighting and stories that still feel alive years later.',
    highlights: [
      pt('Shot list before the day', 'Key moments and family groups are planned in advance.'),
      pt('Edited, colour-graded delivery', 'Every delivered image is reviewed and finished.'),
      pt('Backup of project files', 'Raw backups are kept until final delivery is confirmed.')
    ],
    process: [
      pt('Share date, venue and mood', 'Tell us the occasion, timing and style you enjoy.'),
      pt('Confirm package and shot list', 'Agree on coverage hours, deliverables and timeline.'),
      pt('Shoot and get edited delivery', 'Photos are shot, culled, edited and delivered on schedule.')
    ],
    faq: [
      faq('How soon are edited photos delivered?', 'Turnaround depends on the package and season and is written in your agreement, along with preview timing.'),
      faq('Do you travel for shoots?', 'Outstation shoots are possible with travel and stay arranged; share the location and dates.'),
      faq('Can I get prints or a photobook?', 'Albums, prints and photobooks are available on request as add-ons depending on package.')
    ],
    extras: [
      extra('Maternity Shoot', '₹12,000 onwards', 'Studio or outdoor session with outfit guidance.', '🤰', ['maternity', 'baby shower', 'pregnancy']),
      extra('Newborn Shoot', '₹9,000 onwards', 'Calm, safety-first session with props.', '👶', ['newborn', 'baby', 'infant']),
      extra('Corporate & Event Coverage', '₹8,500 onwards', 'Conference, launch or annual day documentation.', '📸', ['event', 'corporate', 'conference', 'function']),
      extra('Drone Coverage', '₹9,000 onwards', 'Aerial shots for venues and outdoor events.', '🚁', ['drone', 'aerial', 'video', 'cinematic', 'film'])
    ],
    keywords: ['photography', 'photographer', 'photo studio', 'videography', 'videographer', 'pre wedding', 'pre-wedding', 'wedding photographer', 'candid photographer', 'product shoot', 'product photography', 'drone', 'cinematic', 'portrait studio', 'album']
  },

  'professional-services': {
    announcement: 'Clear advice, careful paperwork and deadlines handled without drama.',
    highlights: [
      pt('Confidential handling', 'Client records are shared only with the people involved.'),
      pt('Scope and fees upfront', 'Services, documents needed and charges are explained before starting.'),
      pt('Deadline tracking', 'Filing and compliance dates are tracked and reminded.')
    ],
    process: [
      pt('Share your requirement', 'Tell us the service, entity type and timeline.'),
      pt('Scope and fee estimate', 'Get a checklist of documents and a written quote.'),
      pt('Work executed and updates shared', 'Drafts and filings are shared for confirmation.')
    ],
    faq: [
      faq('What documents do I need for filing or registration?', 'It depends on the service and entity type. Share your case and we will send a checklist before collecting papers.'),
      faq('Are consultations charged?', 'Charges depend on the service and time involved. Ask for the fee and scope before the appointment.'),
      faq('Is my information kept private?', 'Client information is handled confidentially and used only for the work you engage us for.')
    ],
    extras: [
      extra('Company Registration', '₹7,500 onwards', 'Name approval, incorporation and basic documentation.', '🏢', ['company registration', 'incorporation', 'llp', 'pvt ltd', 'business registration', 'startup']),
      extra('Trademark Filing', '₹6,500 onwards', 'Application, class selection and response support.', '®️', ['trademark', 'brand registration', 'copyright', 'ip']),
      extra('GST Return Filing', '₹1,000/month onwards', 'Monthly or quarterly return preparation and filing.', '🧾', ['gst', 'tax', 'filing', 'return', 'accounting', 'bookkeeping']),
      extra('Agreement Drafting', '₹3,500 onwards', 'Rental, service or partnership agreements reviewed.', '📜', ['legal', 'lawyer', 'advocate', 'agreement', 'contract', 'notary', 'court', 'litigation'])
    ],
    keywords: ['chartered accountant', 'ca firm', 'tax consultant', 'tax filing', 'gst', 'gst consultant', 'audit', 'lawyer', 'advocate', 'legal', 'law firm', 'legal services', 'consultant', 'consulting', 'company registration', 'compliance', 'company secretary', 'notary', 'trademark', 'accounting', 'bookkeeping', 'taxation']
  },

  'finance-insurance': {
    announcement: 'Straight answers on money, cover and the next sensible step.',
    highlights: [
      pt('Needs-first conversation', 'Plans are suggested after understanding your goal and cash flow.'),
      pt('Comparisons in plain words', 'Terms, premiums and exclusions are explained without jargon.'),
      pt('Paperwork follow-through', 'Application, verification and servicing updates are tracked.')
    ],
    process: [
      pt('Understand your goal', 'Share the purpose, horizon and budget you are comfortable with.'),
      pt('Compare suitable plans', 'Review options from relevant lenders or insurers.'),
      pt('Application and follow-through', 'Documents, verification and updates are handled till completion.')
    ],
    faq: [
      faq('Are returns or premiums guaranteed?', 'Returns and premiums depend on the product and insurer. Nothing is promised beyond the policy or product documents you receive.'),
      faq('Do you sell loans from multiple banks?', 'Loan options depend on your profile and the lenders we work with. Share your details and we will compare eligibility.'),
      faq('Is my financial data safe?', 'Personal and financial details are used only to process your enquiry and are not shared without your consent.')
    ],
    extras: [
      extra('Term Life Plan', 'On request', 'Cover options sized to income and dependants.', '🛡️', ['life insurance', 'term plan', 'insurance', 'cover']),
      extra('Business Loan', '₹5 lakh onwards', 'Working capital and expansion funding options.', '💼', ['business loan', 'working capital', 'msme', 'loan']),
      extra('Loan Against Property', 'On request', 'Funding against residential or commercial property.', '🏠', ['mortgage', 'home loan', 'loan', 'property loan', 'lap']),
      extra('Retirement & SIP Planning', 'On request', 'Goal-based investing with periodic review.', '📈', ['mutual fund', 'sip', 'investment', 'retirement', 'nps', 'wealth'])
    ],
    keywords: ['finance', 'financial services', 'financial advisor', 'loan', 'loan agent', 'home loan', 'business loan', 'insurance', 'insurance agent', 'mutual fund', 'mutual funds', 'investment', 'bank', 'credit card', 'stock broker', 'demat', 'wealth management', 'sip']
  },

  'furniture-decor': {
    announcement: 'Well-made pieces and warm finishes that make a room feel finished.',
    highlights: [
      pt('Made-to-order sizing', 'Dimensions are matched to your room and use.'),
      pt('Fabric and finish choice', 'Fabric, polish and hardware samples are shown before booking.'),
      pt('Delivery and installation', 'Installation and placement are planned with the order.')
    ],
    process: [
      pt('Share size and style', 'Send room measurements, references and budget.'),
      pt('Pick material and finish', 'Choose fabric, polish, hardware and delivery date.'),
      pt('Make, deliver and install', 'The piece is crafted, checked and set up at your place.')
    ],
    faq: [
      faq('Can furniture be made to my room size?', 'Yes — share room measurements and reference photos for a made-to-order quote.'),
      faq('How long does custom furniture take?', 'Timeline depends on design, material and finishing, and is confirmed with your order.'),
      faq('Is delivery and installation included?', 'It varies by order and location. Ask for delivery and installation to be mentioned in the quote.')
    ],
    extras: [
      extra('TV Unit', '₹18,000 onwards', 'Wall-mounted or floor unit with storage.', '📺', ['tv unit', 'entertainment', 'living room']),
      extra('Study Table', '₹9,500 onwards', 'Compact desk with drawers and cable space.', '📚', ['study', 'office', 'desk', 'work from home']),
      extra('Curtains & Blinds', '₹350/sq ft onwards', 'Fabric and fitting options with measurement visit.', '🪟', ['curtain', 'curtains', 'blinds', 'drapes']),
      extra('Upholstery & Reupholstery', '₹6,000 onwards', 'Sofa and chair fabric change with fresh foam.', '🛋️', ['sofa', 'upholstery', 're upholstery', 'cushion']),
      extra('Cookware & Dinner Set', '₹2,500 onwards', 'Everyday cookware, dinnerware and serveware sets.', '🍽️', ['kitchen', 'utensil', 'utensils', 'cookware', 'dinnerware', 'serveware', 'tableware', 'crockery', 'houseware', 'housewares']),
      extra('Kitchen Appliances', '₹3,500 onwards', 'Mixers, kettles and everyday kitchen appliances.', '🍳', ['appliance', 'appliances', 'kitchenware', 'kitchen utensils'])
    ],
    keywords: ['furniture', 'furniture shop', 'furniture store', 'sofa shop', 'sofa dealer', 'mattress', 'bed', 'home decor', 'decor store', 'curtain', 'curtains', 'carpet', 'lighting', 'lamps', 'handicraft', 'handicrafts', 'handmade', 'pottery', 'painting', 'artisan', 'art gallery', 'gift decor']
  },

  'laundry-cleaning': {
    announcement: 'Careful cleaning, clear pricing and pickup that fits your day.',
    highlights: [
      pt('Garment-wise tagging', 'Every piece is counted and tagged with its care instruction.'),
      pt('Stain check before cleaning', 'Tough marks are flagged and the treatment is explained.'),
      pt('Neat packing', 'Cleaned clothes are pressed and packed ready to wear.')
    ],
    process: [
      pt('Book a pickup', 'Tell us the items, address and preferred slot.'),
      pt('We check fabric and stains', 'Garments are sorted by fabric, colour and care label.'),
      pt('Clean, press and deliver', 'Orders are checked, packed and returned on schedule.')
    ],
    faq: [
      faq('Do you pick up and deliver?', 'Pickup and delivery depend on your area and order size. {contact} to check slots.'),
      faq('What happens to stubborn stains?', 'Stains are checked and treated with care, but some old or chemical stains may be permanent; we will tell you before starting.'),
      faq('What is the turnaround time?', 'Standard orders usually take a day or two depending on the fabric and treatment; urgent options depend on workload.')
    ],
    extras: [
      extra('Blanket Dry Cleaning', '₹450 onwards', 'Soft wash with gentle drying and packing.', '🛌', ['blanket', 'blankets', 'quilt', 'comforter', 'bedsheet']),
      extra('Winter Wear Cleaning', '₹199/piece onwards', 'Wool-safe cleaning for jackets and sweaters.', '🧥', ['winter', 'wool', 'jacket', 'sweater', 'overcoat']),
      extra('Sofa Shampooing', '₹1,200 onwards', 'Under-vacuum, foam wash and drying.', '🛋️', ['sofa', 'carpet', 'upholstery', 'curtain cleaning']),
      extra('Bathroom Deep Cleaning', '₹999 onwards', 'Descaling, tile scrubbing and sanitising.', '🛁', ['deep cleaning', 'bathroom', 'kitchen', 'home cleaning', 'housekeeping'])
    ],
    keywords: ['laundry', 'laundry service', 'dry clean', 'dry cleaning', 'dry cleaner', 'washing', 'ironing', 'ironing service', 'cleaning service', 'cleaning services', 'housekeeping', 'sanitization', 'deep cleaning', 'sofa cleaning', 'blanket cleaning']
  },

  pets: {
    announcement: 'Gentle care, practical advice and a calmer visit for pets and people.',
    highlights: [
      pt('Gentle, low-stress handling', 'Pets are given time to settle before any check or trim.'),
      pt('Clear care instructions', 'Medicines, dosage and warning signs are explained simply.'),
      pt('Vaccination and visit record', 'Records are updated so the next due date is easy to check.')
    ],
    process: [
      pt('Tell us about your pet', 'Share species, age, symptoms or grooming needs.'),
      pt('Consultation or service', 'The vet or groomer checks the pet and explains the plan.'),
      pt('Aftercare guidance', 'Take home clear feeding, medicine or grooming advice.')
    ],
    faq: [
      faq('Do you treat cats and birds too?', 'Species handled depends on the clinic or salon. {contact} and tell us the pet before visiting.'),
      faq('What should I bring to the first vet visit?', 'Carry vaccination records, any prior prescriptions and a note of recent food or behaviour changes.'),
      faq('Is grooming available without a vet appointment?', 'Grooming can usually be booked separately; ask about timings and required vaccinations.')
    ],
    extras: [
      extra('Puppy Training Sessions', '₹4,500 onwards', 'Basic obedience and socialisation with a trainer.', '🐕', ['training', 'obedience', 'puppy', 'dog training']),
      extra('Dog Bath & De-shedding', '₹1,200 onwards', 'Coat wash, blow dry and brushing.', '🛁', ['grooming', 'groomer', 'bath', 'grooming salon', 'dog grooming', 'cat grooming']),
      extra('Aquarium Setup & Care', '₹1,500 onwards', 'Tank cleaning, filter check and fish guidance.', '🐠', ['aquarium', 'fish', 'fish tank', 'aquatics']),
      extra('Pet Boarding', '₹600/day onwards', 'Supervised stay with food and medicine schedules.', '🏠', ['boarding', 'pet hostel', 'daycare', 'pet sitting'])
    ],
    keywords: ['pet', 'pets', 'pet shop', 'pet care', 'pet clinic', 'veterinary', 'veterinary clinic', 'veterinarian', 'vet', 'dog', 'cat', 'dog grooming', 'cat grooming', 'pet grooming', 'pet food', 'aquarium', 'pet training', 'dog training', 'pet boarding']
  },

  'books-sports': {
    announcement: 'Useful finds, honest picks and a shop worth browsing.',
    highlights: [
      pt('Helpful recommendations', 'Staff help match the level, age and interest.'),
      pt('Genuine stock', 'Products are sourced from authorised distributors and brands.'),
      pt('Special-order help', 'Missing titles or gear can be requested through the shop.')
    ],
    process: [
      pt('Tell us the title, sport or gift', 'Share the name, age group and budget.'),
      pt('Check stock or order', 'We confirm what is on the shelf or how soon it can arrive.'),
      pt('Pick up and enjoy', 'Collect in store or ask about local delivery.')
    ],
    faq: [
      faq('Can I order a book that is out of stock?', 'Yes — special orders depend on distributor availability. Share the title, author and edition.'),
      faq('Do you have school and sports gear?', 'Stock moves with the season. Ask for the school list or sport and we will show what is on hand.'),
      faq('Are gift cards or wraps available?', 'Ask at the counter for current gift options, wrapping and bulk gift sets.')
    ],
    extras: [
      extra('Board Games & Puzzles', '₹499 onwards', 'Family games and brain teasers for all ages.', '🎲', ['toys', 'toy', 'puzzle', 'puzzles', 'board game', 'games']),
      extra('Yoga & Fitness Gear', '₹699 onwards', 'Mats, resistance bands and workout accessories.', '🧘', ['sports', 'sports equipment', 'fitness', 'yoga', 'gym accessories']),
      extra('Cricket & Badminton Gear', '₹899 onwards', 'Bats, shuttlecocks and beginner kits.', '🏏', ['cricket', 'badminton', 'football', 'racket', 'ball', 'sports shop']),
      extra('Art & Craft Supplies', '₹299 onwards', 'Drawing pads, colours and hobby kits.', '🎨', ['art', 'craft', 'stationery', 'drawing', 'colours'])
    ],
    keywords: ['book store', 'bookshop', 'books', 'stationery', 'stationery shop', 'sports shop', 'sports store', 'sports equipment', 'toy shop', 'toys', 'music instrument', 'guitar', 'hobby store', 'art supplies', 'novel']
  },

  'security-manpower': {
    announcement: 'Trained people, clear supervision and cover you can rely on.',
    highlights: [
      pt('Verified and trained staff', 'Identity and reference checks are completed before deployment.'),
      pt('Supervisor oversight', 'Site visits and attendance checks keep shifts covered.'),
      pt('Replacement support', 'Backup arrangements are planned for absence and emergencies.')
    ],
    process: [
      pt('Share site and shift needs', 'Tell us the role, headcount, shifts and start date.'),
      pt('Sourcing and screening', 'Candidates are verified and picked for the site profile.'),
      pt('Deployment with supervision', 'Staff join, attendance is tracked and a supervisor stays in touch.')
    ],
    faq: [
      faq('Are your guards and staff verified?', 'Verification covers identity and address checks along with background and reference checks; share your required checklist before deployment.'),
      faq('What is the minimum contract period?', 'Minimum period and shift pattern depend on the role and site requirement. Ask for a written quote.'),
      faq('What if a staff member is absent?', 'Supervised teams include replacement arrangements as per the agreement; confirm the escalation contact in your contract.')
    ],
    extras: [
      extra('Event Security', 'On request', 'Crowd and gate management for functions and events.', '🛡️', ['event security', 'bouncer', 'bouncers', 'marriage security']),
      extra('Female Security Staff', 'On request', 'Trained women guards for malls, societies and offices.', '👮‍♀️', ['female guard', 'women security', 'lady guard']),
      extra('Temporary Staffing', 'On request', 'Short-term workers for events, shifts and projects.', '👥', ['temporary', 'staffing', 'staff', 'recruitment', 'placement', 'labour', 'worker']),
      extra('Facility Housekeeping', 'On request', 'Trained cleaning teams with supervision.', '🧹', ['housekeeping', 'facility', 'cleaning staff', 'caretaker'])
    ],
    keywords: ['security', 'security agency', 'security services', 'security guard', 'guard', 'guards', 'watchman', 'manpower', 'men power', 'man power', 'menpower', 'manpower services', 'manpower supply', 'man power supply', 'men power supply', 'menpower supply', 'staffing', 'staffing agency', 'staff supply', 'worker supply', 'workforce', 'recruitment', 'placement agency', 'facility management', 'facility services', 'housekeeping agency', 'labour supply', 'labor supply', 'labour contractor', 'contract labour']
  },

  'ngo-social': {
    announcement: 'Community work, transparent effort and simple ways to take part.',
    highlights: [
      pt('Transparent use of support', 'Donations and materials go to the listed programmes and are accounted for.'),
      pt('Local volunteers', 'Activities are led by people from the community they serve.'),
      pt('Open activity updates', 'Programme updates and photos are shared with supporters.')
    ],
    process: [
      pt('Learn about the work', 'See the active programmes and current needs.'),
      pt('Choose how to help', 'Volunteer time, skills, materials or funds.'),
      pt('Participate or contribute', 'Join an activity or support a programme with a receipt.')
    ],
    faq: [
      faq('How can I volunteer?', 'Share your skills, city and available days and our coordinator will get in touch when a suitable activity comes up.'),
      faq('How are donations used?', 'Donations support the listed programmes and awareness activities. Ask for a receipt and the details of current campaigns.'),
      faq('Do you accept in-kind donations?', 'Books, clothes, food and equipment are accepted when there is an active need. Please check with us before dropping items.')
    ],
    extras: [
      extra('Volunteer Programme', 'On request', 'Weekend teaching, drives and event support.', '🙋', ['volunteer', 'volunteering', 'internship']),
      extra('Education Support Kit', 'On request', 'Books, bags and stationery for children.', '📚', ['education', 'school', 'children', 'books']),
      extra('Health & Awareness Camp', 'On request', 'Check-up and awareness camp with local partners.', '🩺', ['health camp', 'camp', 'awareness', 'medical camp']),
      extra('Monthly Giving', 'On request', 'Recurring support for ongoing community work.', '❤️', ['donation', 'donate', 'fund', 'charity', 'giving'])
    ],
    keywords: ['ngo', 'trust', 'foundation', 'charity', 'social service', 'welfare', 'religious', 'temple', 'church', 'mosque', 'community', 'community centre', 'donation', 'ashram', 'old age home', 'orphanage', 'care home', 'volunteer', 'social work']
  },

  'solar-energy': {
    announcement: 'Clean, reliable power sized for your roof and your bills.',
    highlights: [
      pt('Usage-based sizing', 'System size is planned from your bill and roof space.'),
      pt('Clear component list', 'Panel, inverter, wiring and mounting specs are listed in the quote.'),
      pt('Safety and earthing checks', 'Earthing, protection and wiring are tested before handover.')
    ],
    process: [
      pt('Share roof and bill', 'Send a recent power bill and basic roof details.'),
      pt('Site check and sizing', 'We inspect shade, structure and suggest the right system.'),
      pt('Install, test and hand over', 'Work is tested, paperwork explained and warranties handed over.')
    ],
    faq: [
      faq('How much subsidy or loan is available?', 'Government subsidy and bank loan schemes change from time to time. We will explain the current paperwork and eligible options for your location.'),
      faq('How long does installation take?', 'A typical rooftop system takes a few working days after materials and net-meter approvals are ready; your schedule is confirmed in the quote.'),
      faq('What maintenance does it need?', 'Basic cleaning and periodic checks keep output healthy. Ask for an AMC option in your quote.')
    ],
    extras: [
      extra('Solar Street Light', '₹9,500 onwards', 'All-in-one light with panel and battery.', '🔆', ['street light', 'solar light', 'outdoor light']),
      extra('Solar Water Heater', '₹18,500 onwards', 'Flat-plate or evacuated tube options with installation.', '🚿', ['water heater', 'geyser', 'solar heater']),
      extra('EV Charger Installation', '₹15,000 onwards', 'Home charging point with wiring and protection.', '🔌', ['ev charger', 'ev charging', 'electric vehicle']),
      extra('Solar AMC & Cleaning', '₹2,500/year onwards', 'Periodic panel wash and performance check.', '🧽', ['amc', 'maintenance', 'cleaning', 'service'])
    ],
    keywords: ['solar', 'solar panel', 'solar panels', 'solar installation', 'rooftop solar', 'solar company', 'solar energy', 'solar water heater', 'solar street light', 'inverter', 'battery', 'renewable energy', 'ev charger', 'net metering']
  },

  'florist-gifts': {
    announcement: 'Fresh flowers and thoughtful gifts arranged for every occasion.',
    highlights: [
      pt('Fresh stock checked before packing', 'Flowers are sorted and any tired stems removed.'),
      pt('Occasion-ready wrapping', 'Each order is packed with clean wrapping and a note card.'),
      pt('Custom requests handled', 'Colour, size and budget can be adjusted on request.')
    ],
    process: [
      pt('Tell us the occasion', 'Share the date, recipient and delivery timing.'),
      pt('Pick colours and budget', 'Choose flowers, hamper items and a message card.'),
      pt('Arranged and packed', 'Pick up from the shop or ask about local delivery.')
    ],
    faq: [
      faq('Which flowers are available today?', 'Fresh stock changes daily and by season. {contact} and we will tell you what is fresh right now.'),
      faq('Can I request a custom hamper?', 'Yes — share your budget, recipient and preferences such as chocolates, flowers or dry fruits and we will suggest a packing.'),
      faq('Do you deliver outside the city?', 'Local delivery is easy to arrange; outstation courier depends on the item and destination. Share the pin code to confirm.')
    ],
    extras: [
      extra('Bridal Entry Florals', '₹4,500 onwards', 'Hand-held posy and floral jewellery options.', '💐', ['bridal', 'wedding', 'shaadi', 'flower decoration', 'decor']),
      extra('Car Decoration', '₹3,500 onwards', 'Fresh flower arrangement for the wedding car.', '🚗', ['car decoration', 'car decor', 'wedding car']),
      extra('Balloon Bouquet', '₹799 onwards', 'Helium-free or helium options for celebrations.', '🎈', ['balloon', 'balloons', 'birthday', 'party']),
      extra('Chocolate & Teddy Hamper', '₹1,499 onwards', 'Curated treats packed with a handwritten note.', '🧸', ['hamper', 'chocolate', 'teddy', 'gift', 'anniversary'])
    ],
    keywords: ['florist', 'flower shop', 'flower store', 'flowers', 'bouquet', 'bouquet delivery', 'flower decoration', 'wedding flowers', 'gift', 'gift shop', 'gift store', 'gifts', 'gift hamper', 'gift hampers', 'hamper', 'hampers', 'balloons', 'gift items']
  },

  other: {
    announcement: 'Quality products and services from a local team that answers.',
    highlights: [
      pt('Direct answers', 'Call or message and speak to someone who knows the work.'),
      pt('Clear scope', 'What is included and what it costs is explained upfront.'),
      pt('Follow-through', 'The team stays available until the job is properly handed over.')
    ],
    process: [
      pt('Tell us what you need', 'Share the requirement, quantity and timeline.'),
      pt('Get a clear plan and price', 'We confirm scope, cost and delivery or visit time.'),
      pt('Work done and handed over', 'You receive what was agreed and can ask follow-up questions.')
    ],
    faq: [
      faq('How do I get in touch?', '{contact} and share what you are looking for.'),
      faq('Do you take custom requirements?', 'Yes — share the details and we will confirm what is possible, the timeline and the price.'),
      faq('Where are you located?', '{address}.')
    ],
    extras: [
      extra('Custom Requirement', 'On request', 'Tell us the need and get a tailored quote.', '✨', ['custom', 'consulting', 'service']),
      extra('Bulk Enquiry', 'On request', 'Quantity-based pricing for larger orders.', '📦', ['bulk', 'wholesale', 'quantity']),
      extra('Follow-up Support', 'On request', 'Ask questions after delivery or service.', '🤝', ['support', 'help', 'service'])
    ]
  }
}

export function playbookFor(archetypeId: string): TradePlaybook | undefined {
  return TRADE_PLAYBOOKS[archetypeId]
}

export function playbookKeywords(archetypeId: string): string[] {
  return TRADE_PLAYBOOKS[archetypeId]?.keywords || []
}
