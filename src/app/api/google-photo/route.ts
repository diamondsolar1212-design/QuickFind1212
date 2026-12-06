import { NextRequest, NextResponse } from 'next/server'
import { getGooglePlacesKey } from '@/lib/google-places'

// Proxies Google Places photos so the API key never reaches the browser.
export async function GET(request: NextRequest) {
  const key = getGooglePlacesKey()
  if (!key) {
    return NextResponse.json({ error: 'Google Places is not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const name = searchParams.get('name') || ''
  const widthRaw = parseInt(searchParams.get('w') || '480', 10)
  const width = Math.min(Math.max(Number.isFinite(widthRaw) ? widthRaw : 480, 100), 800)

  // Only allow real photo resource names, never arbitrary upstream URLs.
  if (!/^places\/[A-Za-z0-9_.-]+\/photos\/[A-Za-z0-9_.-]+$/.test(name)) {
    return NextResponse.json({ error: 'Invalid photo reference' }, { status: 400 })
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)

  try {
    const upstream = await fetch(
      `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${width}&key=${encodeURIComponent(key)}`,
      { signal: controller.signal, cache: 'no-store' }
    )

    if (!upstream.ok) {
      return NextResponse.json({ error: 'Photo unavailable' }, { status: 404 })
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg'
    const bytes = new Uint8Array(await upstream.arrayBuffer())

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400'
      }
    })
  } catch {
    return NextResponse.json({ error: 'Photo unavailable' }, { status: 404 })
  } finally {
    clearTimeout(timer)
  }
}
