import { NextRequest, NextResponse } from 'next/server'
import { buildDesignKit, getSiteAssets } from '@/lib/site-assets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const limitRaw = Number(params.get('limit') || 6)
  const limit = Number.isFinite(limitRaw) ? Math.max(2, Math.min(Math.round(limitRaw), 8)) : 6

  try {
    const result = await getSiteAssets({
      archetype: params.get('archetype'),
      category: params.get('category'),
      subcategory: params.get('subcategory'),
      template: params.get('template'),
      limit
    })
    return NextResponse.json(result, {
      headers: { 'Cache-Control': 'no-store' }
    })
  } catch (err) {
    console.error('[GET /api/site-assets]', err)
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        source: 'builtIn',
        query: '',
        images: [],
        design: buildDesignKit(params.get('template'))
      },
      { status: 200 }
    )
  }
}
