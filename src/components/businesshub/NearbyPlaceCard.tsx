'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  MapPin, Phone, Navigation, Database, MessageCircle, Star, Globe
} from 'lucide-react'
import type { NearbyPlace } from '@/store/app'
import { useAuthGate } from '@/lib/use-auth-gate'

interface Props {
  place: NearbyPlace
  index?: number
}

function externalUrl(url: string): string {
  if (!url) return ''
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

export function NearbyPlaceCard({ place, index = 0 }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const requireAuth = useAuthGate()
  const isGoogle = place.source === 'google'
  const mapsHref =
    place.googleMapsUri ||
    `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`
  const websiteHref = externalUrl(place.website)
  const whatsappHref = place.whatsapp ? `https://wa.me/${place.whatsapp}` : ''
  const showPhoto = Boolean(place.imageUrl) && !imageFailed

  return (
    <div
      className="group bg-card rounded-xl border border-border/60 border-l-4 overflow-hidden hover:shadow-md hover:border-brand/30 transition-all animate-fadeInUp flex"
      style={{
        animationDelay: `${index * 30}ms`,
        borderLeftColor: place.imageColor
      }}
    >
      {/* Image / Logo area */}
      <div
        className="relative w-24 sm:w-28 h-24 sm:h-auto flex-shrink-0 overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${place.imageColor} 0%, ${place.imageColor}dd 100%)`
        }}
      >
        {showPhoto ? (
          <img
            src={place.imageUrl as string}
            alt={place.name}
            className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="text-3xl sm:text-4xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">
            {place.emoji}
          </div>
        )}
        {/* Source badge */}
        <div className="absolute top-1.5 left-1.5">
          <span
            className={`text-[8px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm ${
              isGoogle ? 'bg-white/90 text-blue-700' : 'bg-black/40 text-white'
            }`}
          >
            {isGoogle ? 'GOOGLE' : 'OSM'}
          </span>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 p-3 flex flex-col min-w-0">
        {/* Top row: name + distance */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-sm text-navy leading-snug line-clamp-1 group-hover:text-brand transition-colors flex-1">
            {place.name}
          </h3>
          <span className="text-[11px] font-bold text-brand bg-brand-soft/50 px-1.5 py-0.5 rounded flex-shrink-0">
            {place.distance} km
          </span>
        </div>

        {/* Category + rating */}
        <div className="text-[11px] text-muted-foreground mb-1.5 flex items-center gap-1.5 flex-wrap">
          <span className="text-blue-700 font-semibold">{place.category}</span>
          <span className="text-muted-foreground/40">·</span>
          <span className="capitalize">{place.type.replace(/_/g, ' ')}</span>
          {isGoogle && typeof place.rating === 'number' && (
            <span className="inline-flex items-center gap-0.5 font-semibold text-amber-600">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {place.rating.toFixed(1)}
              {place.reviewCount ? (
                <span className="text-muted-foreground font-normal">({place.reviewCount})</span>
              ) : null}
            </span>
          )}
        </div>

        {/* Address */}
        <div className="flex items-start gap-1 text-[11px] text-muted-foreground mb-2 flex-1">
          <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5 text-brand" />
          <span className="line-clamp-2">{place.address}</span>
        </div>

        {/* Source attribution */}
        <div className="text-[10px] text-muted-foreground/70 mb-2 flex items-center gap-1">
          <Database className="w-2.5 h-2.5" />
          <span>{isGoogle ? 'via Google Maps' : 'via OpenStreetMap'}</span>
        </div>

        {/* Action row — external data: call, navigation, website, WhatsApp only */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-border/50 mt-auto flex-wrap">
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-[11px] border-blue-500/30 text-blue-700 hover:bg-blue-50 font-semibold"
            onClick={() => requireAuth(() => window.open(mapsHref, '_blank', 'noopener,noreferrer'))}
          >
            <Navigation className="w-3 h-3 mr-1" />
            Navigate
          </Button>
          {place.phone && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-[11px] border-emerald-500/30 text-emerald-700 hover:bg-emerald-50 font-semibold"
              onClick={() => requireAuth(() => { window.location.href = `tel:${place.phone}` })}
              title="Call"
            >
              <Phone className="w-3.5 h-3.5 mr-1" />
              Call
            </Button>
          )}
          {websiteHref && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-[11px] border-sky-500/30 text-sky-700 hover:bg-sky-50 font-semibold"
              onClick={() => requireAuth(() => window.open(websiteHref, '_blank', 'noopener,noreferrer'))}
              title="Website"
            >
              <Globe className="w-3.5 h-3.5 mr-1" />
              Website
            </Button>
          )}
          {whatsappHref && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-[11px] border-emerald-500/40 text-emerald-700 hover:bg-emerald-50 font-semibold"
              onClick={() => requireAuth(() => window.open(whatsappHref, '_blank', 'noopener,noreferrer'))}
              title="WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              WhatsApp
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
