import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { MARKETPLACE_CATEGORIES, categoryEmoji } from '@/lib/marketplace-taxonomy'

export async function GET() {
  try {
    const businesses = await db.business.findMany({ select: { category: true, subcategory: true } })

    const counts = new Map<string, number>()
    const liveSubcategories = new Map<string, Set<string>>()
    const unknownCategories = new Map<string, number>()
    const knownByKey = new Map(
      MARKETPLACE_CATEGORIES.map((category) => [category.name.toLowerCase(), category.name] as const)
    )

    for (const b of businesses) {
      const rawName = String(b.category || '').trim()
      if (!rawName) continue
      const canonical = knownByKey.get(rawName.toLowerCase()) || rawName
      counts.set(canonical, (counts.get(canonical) || 0) + 1)

      if (!knownByKey.has(rawName.toLowerCase())) {
        unknownCategories.set(canonical, (unknownCategories.get(canonical) || 0) + 1)
      }

      if (b.subcategory) {
        const subSet = liveSubcategories.get(canonical) || new Set<string>()
        subSet.add(b.subcategory)
        liveSubcategories.set(canonical, subSet)
      }
    }

    const categories = MARKETPLACE_CATEGORIES.map((category) => {
      const liveCount = counts.get(category.name) || 0
      const seen = new Set(category.subcategories.map((sub) => sub.toLowerCase()))
      const liveSubs = Array.from(liveSubcategories.get(category.name) || []).filter((sub) => {
        const key = sub.trim().toLowerCase()
        if (!key || seen.has(key)) return false
        seen.add(key)
        return true
      })
      return {
        name: category.name,
        emoji: categoryEmoji(category.name),
        count: liveCount,
        subcategories: [...category.subcategories, ...liveSubs],
        group: category.group,
        sources: category.sources
      }
    })

    // Keep any custom category an admin typed earlier reachable even when it is
    // not part of the published directory taxonomy.
    for (const [name, count] of unknownCategories) {
      categories.push({
        name,
        emoji: categoryEmoji(name),
        count,
        subcategories: Array.from(liveSubcategories.get(name) || []),
        group: 'quickfind',
        sources: ['quickfind']
      })
    }

    return NextResponse.json({ categories })
  } catch (err) {
    console.error('[GET /api/categories]', err)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
