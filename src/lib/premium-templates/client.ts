'use client'

// Client-side loader for premium template source files (served from /public).
import { useEffect, useState } from 'react'
import { isPremiumTemplate } from './meta'

const cache = new Map<string, Promise<string>>()

export function premiumTemplateUrl(id: string): string {
  return `/premium-templates/${encodeURIComponent(id)}/index.html`
}

export function loadPremiumTemplateHtml(id: string): Promise<string> {
  if (!isPremiumTemplate(id)) return Promise.resolve('')
  const hit = cache.get(id)
  if (hit) return hit
  const pending = fetch(premiumTemplateUrl(id))
    .then((res) => {
      if (!res.ok) throw new Error(`Template ${id} could not be loaded`)
      return res.text()
    })
    .catch((err) => {
      cache.delete(id)
      throw err
    })
  cache.set(id, pending)
  return pending
}

/** Returns the template source once fetched, or null while loading. */
export function usePremiumTemplateHtml(id: string | null | undefined): string | null {
  const key = id && isPremiumTemplate(id) ? id : ''
  const [loaded, setLoaded] = useState<{ key: string; html: string } | null>(null)
  useEffect(() => {
    if (!key) return
    let alive = true
    loadPremiumTemplateHtml(key)
      .then((source) => {
        if (alive) setLoaded({ key, html: source })
      })
      .catch(() => {
        if (alive) setLoaded({ key, html: '' })
      })
    return () => {
      alive = false
    }
  }, [key])
  return key && loaded && loaded.key === key && loaded.html ? loaded.html : null
}
