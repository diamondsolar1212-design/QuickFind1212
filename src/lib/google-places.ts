// Server-side Google Places (New) integration for the "Nearby Places" cards.
//
// The rest of the marketplace keeps using the local database. This module only
// enriches the location-based section: when a Google Places API key is present
// the cards show live Google data, otherwise the API route falls back to the
// existing OpenStreetMap/Overpass implementation.

import type { NearbyPlace } from '@/store/app'

const PLACES_ENDPOINT = 'https://places.googleapis.com/v1/places:searchNearby'

const FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.rating',
  'places.userRatingCount',
  'places.googleMapsUri',
  'places.websiteUri',
  'places.nationalPhoneNumber',
  'places.internationalPhoneNumber',
  'places.primaryType',
  'places.primaryTypeDisplayName',
  'places.types',
  'places.photos'
].join(',')

// Everyday consumer-facing business types. Keeping this list focused avoids
// parks, bus stops and other POIs that do not belong in a marketplace.
const INCLUDED_TYPES = [
  'restaurant',
  'cafe',
  'bakery',
  'bar',
  'supermarket',
  'convenience_store',
  'clothing_store',
  'shoe_store',
  'jewelry_store',
  'electronics_store',
  'hardware_store',
  'furniture_store',
  'florist',
  'beauty_salon',
  'hair_salon',
  'spa',
  'pharmacy',
  'hospital',
  'doctor',
  'dentist',
  'bank',
  'atm',
  'gas_station',
  'car_repair',
  'laundry',
  'travel_agency',
  'real_estate_agency',
  'school',
  'gym',
  'movie_theater',
  'hotel',
  'shopping_mall',
  'department_store'
]

interface CategoryMeta {
  category: string
  emoji: string
  imageColor: string
}

const DEFAULT_META: CategoryMeta = { category: 'Local Business', emoji: '🏪', imageColor: '#6b7280' }

const TYPE_RULES: Array<{ types: string[]; meta: CategoryMeta }> = [
  {
    types: ['restaurant', 'meal_takeaway', 'meal_delivery', 'bar', 'night_club'],
    meta: { category: 'Restaurants', emoji: '🍽️', imageColor: '#dc2626' }
  },
  {
    types: ['cafe', 'coffee_shop'],
    meta: { category: 'Food & Beverages', emoji: '☕', imageColor: '#92400e' }
  },
  {
    types: ['bakery'],
    meta: { category: 'Food & Sweets', emoji: '🥐', imageColor: '#c026d3' }
  },
  {
    types: ['supermarket', 'convenience_store', 'grocery_store', 'liquor_store'],
    meta: { category: 'Grocery & Essentials', emoji: '🛒', imageColor: '#16a34a' }
  },
  {
    types: ['clothing_store', 'shoe_store', 'jewelry_store', 'department_store', 'shopping_mall'],
    meta: { category: 'Textiles & Apparel', emoji: '🧵', imageColor: '#7c3aed' }
  },
  {
    types: ['electronics_store', 'home_goods_store'],
    meta: { category: 'Electronics', emoji: '📱', imageColor: '#0284c7' }
  },
  {
    types: ['furniture_store', 'hardware_store', 'laundry', 'electrician', 'plumber', 'locksmith', 'moving_company'],
    meta: { category: 'Home Services', emoji: '🔧', imageColor: '#15803d' }
  },
  {
    types: ['beauty_salon', 'hair_salon', 'spa', 'nail_salon'],
    meta: { category: 'Beauty & Personal Care', emoji: '💇', imageColor: '#be185d' }
  },
  {
    types: ['pharmacy', 'drugstore', 'hospital', 'doctor', 'dentist', 'veterinary_care', 'physiotherapist', 'gym'],
    meta: { category: 'Health & Wellness', emoji: '⚕️', imageColor: '#15803d' }
  },
  {
    types: ['bank', 'atm', 'accounting', 'insurance_agency', 'finance'],
    meta: { category: 'Finance', emoji: '🏦', imageColor: '#0e7490' }
  },
  {
    types: ['gas_station', 'car_repair', 'car_wash', 'car_dealer', 'bicycle_store'],
    meta: { category: 'Automobile', emoji: '⛽', imageColor: '#475569' }
  },
  {
    types: ['travel_agency', 'hotel', 'lodging', 'tourist_attraction'],
    meta: { category: 'Travel Booking', emoji: '✈️', imageColor: '#0e7490' }
  },
  {
    types: ['real_estate_agency'],
    meta: { category: 'Real Estate', emoji: '🏠', imageColor: '#16a34a' }
  },
  {
    types: ['school', 'university', 'primary_school', 'secondary_school', 'book_store', 'library'],
    meta: { category: 'Education', emoji: '🎓', imageColor: '#7c3aed' }
  },
  {
    types: ['movie_theater', 'amusement_park', 'casino'],
    meta: { category: 'Entertainment', emoji: '🎬', imageColor: '#db2777' }
  },
  {
    types: ['florist'],
    meta: { category: 'Grocery & Essentials', emoji: '💐', imageColor: '#16a34a' }
  }
]

function haversine(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function getGooglePlacesKey(): string | null {
  const key = (process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '').trim()
  return key || null
}

export function mapGoogleType(types: string[], primaryType?: string): CategoryMeta {
  const all = new Set<string>([...(primaryType ? [primaryType] : []), ...types])
  for (const rule of TYPE_RULES) {
    if (rule.types.some((type) => all.has(type))) return rule.meta
  }
  return DEFAULT_META
}

function toNearbyPlace(raw: any, userLat: number, userLng: number): NearbyPlace | null {
  const lat = Number(raw?.location?.latitude)
  const lng = Number(raw?.location?.longitude)
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null

  const types = Array.isArray(raw.types) ? raw.types.map(String) : []
  const primaryType = typeof raw.primaryType === 'string' ? raw.primaryType : ''
  const meta = mapGoogleType(types, primaryType)
  const photoName =
    Array.isArray(raw.photos) && raw.photos[0] && typeof raw.photos[0].name === 'string'
      ? raw.photos[0].name
      : ''

  return {
    id: `google-${raw.id || `${lat},${lng}`}`,
    name: raw.displayName?.text || meta.category,
    category: meta.category,
    emoji: meta.emoji,
    imageColor: meta.imageColor,
    type: raw.primaryTypeDisplayName?.text || primaryType.replace(/_/g, ' ') || 'place',
    address: raw.formattedAddress || 'Address not available',
    phone: raw.nationalPhoneNumber || raw.internationalPhoneNumber || '',
    whatsapp: '',
    website: raw.websiteUri || '',
    lat,
    lng,
    distance: Math.round(haversine(userLat, userLng, lat, lng) * 10) / 10,
    source: 'google',
    rating: Number.isFinite(Number(raw.rating)) ? Number(raw.rating) : undefined,
    reviewCount: Number.isFinite(Number(raw.userRatingCount)) ? Number(raw.userRatingCount) : undefined,
    imageUrl: photoName ? `/api/google-photo?name=${encodeURIComponent(photoName)}&w=480` : null,
    googleMapsUri: raw.googleMapsUri || ''
  }
}

export interface GoogleNearbyOptions {
  lat: number
  lng: number
  /** Radius in metres, already clamped by the caller. */
  radius: number
  limit: number
  timeoutMs?: number
}

/**
 * Fetch nearby businesses from Google Places API (New).
 * Throws on network/API errors so the caller can fall back to OpenStreetMap.
 */
export async function searchGoogleNearby({
  lat,
  lng,
  radius,
  limit,
  timeoutMs = 8000
}: GoogleNearbyOptions): Promise<NearbyPlace[]> {
  const key = getGooglePlacesKey()
  if (!key) return []

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(PLACES_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': FIELD_MASK
      },
      body: JSON.stringify({
        includedTypes: INCLUDED_TYPES,
        maxResultCount: Math.min(Math.max(limit, 1), 20),
        rankPreference: 'DISTANCE',
        languageCode: 'en',
        locationRestriction: {
          circle: {
            center: { latitude: lat, longitude: lng },
            radius
          }
        }
      }),
      signal: controller.signal,
      cache: 'no-store'
    })

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      throw new Error(`Google Places responded ${res.status}${detail ? `: ${detail.slice(0, 240)}` : ''}`)
    }

    const data = await res.json()
    const places = Array.isArray(data.places) ? data.places : []

    return places
      .map((place: any) => toNearbyPlace(place, lat, lng))
      .filter((place: NearbyPlace | null): place is NearbyPlace => place !== null)
      .filter((place) => place.distance <= radius / 1000)
      .sort((a, b) => a.distance - b.distance)
  } finally {
    clearTimeout(timer)
  }
}
