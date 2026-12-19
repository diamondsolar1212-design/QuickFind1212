'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useApp } from '@/store/app'
import { useI18n } from '@/store/i18n'
import { categoryVisual } from '@/lib/category-visuals'
import { CATEGORY_SOURCE_LABELS, type CategorySource } from '@/lib/marketplace-taxonomy'
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react'

interface CategoryOption {
  name: string
  emoji: string
  count: number
  subcategories: string[]
  group?: CategorySource
  sources?: CategorySource[]
}

interface Props {
  categories: CategoryOption[]
  onPick: (cat: string) => void
  onSubcategoryPick?: (cat: string, subcategory: string) => void
}

const SOURCES: CategorySource[] = ['quickfind', 'justdial', 'indiamart']
const COLLAPSED_SUBCATEGORIES = 6

export function CategoriesGrid({ categories, onPick, onSubcategoryPick }: Props) {
  const { t } = useI18n()
  const { setSelectedCategory, setSelectedSubcategory } = useApp()
  const [query, setQuery] = useState('')
  const [source, setSource] = useState<'all' | CategorySource>('all')
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const sourceCounts = useMemo(() => {
    const counts: Record<CategorySource, number> = { quickfind: 0, justdial: 0, indiamart: 0 }
    for (const category of categories) {
      const sources = category.sources?.length ? category.sources : [category.group || 'quickfind']
      for (const item of sources) counts[item] += 1
    }
    return counts
  }, [categories])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return categories.filter((category) => {
      const sources = category.sources?.length ? category.sources : [category.group || 'quickfind']
      if (source !== 'all' && !sources.includes(source)) return false
      if (!term) return true
      return (
        category.name.toLowerCase().includes(term) ||
        category.subcategories.some((sub) => sub.toLowerCase().includes(term))
      )
    })
  }, [categories, query, source])

  const toggleExpanded = (name: string) => {
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  const pickCategory = (name: string) => {
    setSelectedCategory(name)
    onPick(name)
  }

  const pickSubcategory = (category: string, subcategory: string) => {
    if (onSubcategoryPick) {
      onSubcategoryPick(category, subcategory)
    } else {
      setSelectedCategory(category)
      setSelectedSubcategory(subcategory)
      onPick(category)
    }
  }

  return (
    <div className="space-y-4">
      {/* Search + directory filter */}
      <div className="rounded-2xl border border-border/60 bg-card p-3 shadow-sm sm:p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search all categories or subcategories..."
              aria-label="Search all categories or subcategories"
              className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-brand"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear category search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSource('all')}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                source === 'all'
                  ? 'border-brand bg-brand text-brand-foreground'
                  : 'border-border bg-background text-foreground hover:border-brand/50 hover:text-brand'
              }`}
            >
              All ({categories.length})
            </button>
            {SOURCES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSource(item)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  source === item
                    ? 'border-brand bg-brand text-brand-foreground'
                    : 'border-border bg-background text-foreground hover:border-brand/50 hover:text-brand'
                }`}
              >
                {CATEGORY_SOURCE_LABELS[item]} ({sourceCounts[item]})
              </button>
            ))}
          </div>
        </div>
        {(query.trim() || source !== 'all') && (
          <p className="mt-2 px-1 text-[11px] text-muted-foreground">
            Showing {filtered.length} {filtered.length === 1 ? 'category' : 'categories'} ·{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSource('all')
              }}
              className="font-semibold text-brand hover:underline"
            >
              Reset filters
            </button>
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <Card className="border-dashed">
          <div className="p-8 text-center">
            <p className="text-sm font-bold text-navy">No category matched “{query.trim()}”</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try a shorter keyword or browse all three directories.
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((cat) => {
            const visual = categoryVisual(cat.name)
            const Icon = visual.icon
            const term = query.trim().toLowerCase()
            const sortedSubcategories = term
              ? [
                  ...cat.subcategories.filter((sub) => sub.toLowerCase().includes(term)),
                  ...cat.subcategories.filter((sub) => !sub.toLowerCase().includes(term))
                ]
              : cat.subcategories
            const isExpanded = expanded.has(cat.name)
            const visibleSubcategories = isExpanded
              ? sortedSubcategories
              : sortedSubcategories.slice(0, COLLAPSED_SUBCATEGORIES)
            const sourceList = cat.sources?.length ? cat.sources : [cat.group || 'quickfind']
            const hiddenCount = Math.max(cat.subcategories.length - visibleSubcategories.length, 0)

            return (
              <Card
                key={cat.name}
                className="flex flex-col border-border/60 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg animate-fadeInUp"
              >
                <button
                  type="button"
                  onClick={() => pickCategory(cat.name)}
                  className="group flex items-start gap-3 text-left"
                >
                  <span
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105"
                    style={{ background: visual.soft }}
                  >
                    <Icon className="h-6 w-6" style={{ color: visual.color }} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-tight text-navy transition-colors group-hover:text-brand">
                      {cat.name}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-1">
                      <Badge
                        variant="outline"
                        className="border-brand/30 bg-brand-soft/30 text-[10px] font-medium text-brand"
                      >
                        {cat.count === 1 ? t('cat_businesses_one') : t('cat_businesses', { count: cat.count })}
                      </Badge>
                      <span className="text-[10px] font-medium text-muted-foreground">
                        {cat.subcategories.length} subcategories
                      </span>
                    </span>
                    <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/80">
                      {sourceList.map((item) => CATEGORY_SOURCE_LABELS[item]).join(' + ')}
                    </span>
                  </span>
                </button>

                {cat.subcategories.length > 0 && (
                  <div className="mt-3 border-t border-border/60 pt-2.5">
                    <div className="flex flex-wrap gap-1">
                      {visibleSubcategories.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => pickSubcategory(cat.name, sub)}
                          className="max-w-full truncate rounded-full border border-border/70 bg-background px-2 py-0.5 text-[10px] font-medium text-foreground/80 transition-colors hover:border-brand/50 hover:bg-brand-soft/30 hover:text-brand"
                          title={sub}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                    {cat.subcategories.length > COLLAPSED_SUBCATEGORIES && (
                      <button
                        type="button"
                        onClick={() => toggleExpanded(cat.name)}
                        className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-brand hover:underline"
                      >
                        {isExpanded ? (
                          <>
                            Show fewer <ChevronUp className="h-3 w-3" />
                          </>
                        ) : (
                          <>
                            +{hiddenCount} more subcategories <ChevronDown className="h-3 w-3" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
