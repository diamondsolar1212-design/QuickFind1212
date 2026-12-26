'use client'

import { useId } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  Loader2,
  Package,
  Palette,
  ShieldCheck,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  CATEGORY_SOURCE_LABELS,
  MARKETPLACE_CATEGORIES,
  type CategorySource
} from '@/lib/marketplace-taxonomy'
import { businessDatabaseStats } from '@/lib/business-database'
import type { BusinessDetailSuggestions } from '@/lib/business-details-suggestions'
import type { BusinessDirection } from '@/lib/site-engine/ai-director'
import type { RequirementContentOption } from '@/lib/website-requirement-content'
import type { BusinessData } from '@/lib/template-engine'
import { premiumTemplatePages } from '@/lib/premium-templates/meta'
import { TemplateThumb } from './SitePreviewFrame'
import { templateById, type TemplateChoice } from './templateCatalog'

interface AiWebsiteStudioProps {
  phase: 1 | 2 | 3
  onPhaseChange: (phase: 1 | 2 | 3) => void

  // Phase 1 - theme
  templates: TemplateChoice[]
  totalTemplates: number
  templateCategories: Array<{ category: string; count: number }>
  selectedTemplate: string
  recommendedTemplate: string
  templateCategory: string
  businessTemplateCategory: string
  onTemplateCategoryChange: (category: string) => void
  onSelectTemplate: (id: string) => void
  thumbSeed: BusinessData

  // Phase 2 - business details + live suggestions
  name: string
  onNameChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
  subcategory: string
  onSubcategoryChange: (value: string) => void
  subcategoryOptions: string[]
  description: string
  onDescriptionChange: (value: string) => void
  tags: string
  onTagsChange: (value: string) => void
  requirement: string
  onRequirementChange: (value: string) => void
  suggestions: BusinessDetailSuggestions
  onUseSuggestedCategory: (category: string) => void
  onUseSuggestedSubcategory: (subcategory: string) => void
  onUseSuggestedDescription: (description: string) => void
  onToggleSuggestedTag: (tag: string) => void
  onAutoFillDetails: () => void

  // Phase 3 - AI plan, content style and build actions
  direction: BusinessDirection
  contentOptions: RequirementContentOption[]
  selectedContentOptionId: string
  onSelectContentOption: (id: string) => void
  onGenerate: (publish: boolean) => void
  submitting: boolean
  aiBuilding: boolean
  autoCreated: boolean
}

const CATEGORY_GROUPS: Array<{ source: CategorySource; label: string; items: string[] }> = (
  ['quickfind', 'justdial', 'indiamart'] as CategorySource[]
)
  .map((source) => ({
    source,
    label: CATEGORY_SOURCE_LABELS[source],
    items: MARKETPLACE_CATEGORIES.filter((category) => category.group === source).map((category) => category.name)
  }))
  .filter((group) => group.items.length > 0)

const DB_STATS = businessDatabaseStats()
const DB_TOTAL_RECORDS = DB_STATS.curatedBusinessTypes + DB_STATS.archetypes + DB_STATS.marketplaceSubcategories

const chipBase =
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors'
const chipActive = 'border-brand bg-brand text-brand-foreground'
const chipIdle = 'border-border bg-background text-foreground hover:border-brand/50 hover:bg-brand-soft/30'

const PHASE_STEPS = [
  { id: 1 as const, label: 'Choose theme', icon: Palette },
  { id: 2 as const, label: 'Business details', icon: FileText },
  { id: 3 as const, label: 'AI builds website', icon: Sparkles }
]

export function AiWebsiteStudio({
  phase,
  onPhaseChange,
  templates,
  totalTemplates,
  templateCategories,
  selectedTemplate,
  recommendedTemplate,
  templateCategory,
  businessTemplateCategory,
  onTemplateCategoryChange,
  onSelectTemplate,
  thumbSeed,
  name,
  onNameChange,
  category,
  onCategoryChange,
  subcategory,
  onSubcategoryChange,
  subcategoryOptions,
  description,
  onDescriptionChange,
  tags,
  onTagsChange,
  requirement,
  onRequirementChange,
  suggestions,
  onUseSuggestedCategory,
  onUseSuggestedSubcategory,
  onUseSuggestedDescription,
  onToggleSuggestedTag,
  onAutoFillDetails,
  direction,
  contentOptions,
  selectedContentOptionId,
  onSelectContentOption,
  onGenerate,
  submitting,
  aiBuilding,
  autoCreated
}: AiWebsiteStudioProps) {
  const subcategoryListId = useId()
  const selectedMeta = templateById(selectedTemplate)
  const selectedOption = contentOptions.find((option) => option.id === selectedContentOptionId) || contentOptions[0]
  const selectedTags = tags
    .split(',')
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
  const pages = premiumTemplatePages(selectedTemplate)
  const selectedPages = pages.length > 0 ? pages : premiumTemplatePages('59-housewares')
  const trustPoints = selectedOption?.studio.highlights?.length || direction.highlights.length
  const faqCount = selectedOption?.studio.faq?.length || direction.faq.length
  const processCount = selectedOption?.studio.process?.length || direction.process.length
  const detectedLabel = suggestions.detectedType || direction.label
  const detailsReady = Boolean(name.trim() && description.trim())
  const busy = submitting || aiBuilding

  const goNextFromTheme = () => {
    // Confirm the currently highlighted theme so later details never silently
    // replace the provider's first choice.
    onSelectTemplate(selectedTemplate)
    onPhaseChange(2)
  }

  return (
    <div className="rounded-xl border-2 border-brand/30 bg-gradient-to-br from-brand-soft/35 via-card to-card p-3.5 shadow-sm">
      <div className="flex items-start gap-2.5">
        <span className="w-8 h-8 rounded-full bg-brand text-brand-foreground flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold">AI Website Studio</div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            Theme first, then business details, then AI builds the complete website with copy, products, buttons,
            gallery and SEO. You can edit every field afterwards.
          </p>
        </div>
        <span className="ml-auto hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700">
          Offline AI
        </span>
      </div>

      {/* Three-phase progress */}
      <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {PHASE_STEPS.map((item, index) => {
          const Icon = item.icon
          const active = phase === item.id
          const done = phase > item.id
          const clickable = item.id < phase
          return (
            <div key={item.id} className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => { if (clickable) onPhaseChange(item.id) }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'border-brand bg-brand text-brand-foreground'
                    : done
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-border bg-background text-muted-foreground'
                }`}
              >
                {done ? <Check className="w-3 h-3" /> : <Icon className="w-3 h-3" />}
                <span>{item.id}. {item.label}</span>
              </button>
              {index < PHASE_STEPS.length - 1 && (
                <span className={`h-px w-4 ${phase > item.id ? 'bg-emerald-400' : 'bg-border'}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* ================= PHASE 1: THEME ================= */}
      {phase === 1 && (
        <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-2 text-[11px] leading-snug text-emerald-900">
            <div className="flex flex-wrap items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>
                {name.trim() || requirement.trim() ? (
                  <>
                    AI recommendation for <b>{direction.label}</b> ({Math.round(direction.confidence * 100)}% match):{' '}
                  </>
                ) : (
                  <>AI starting pick: </>
                )}
                <b>{templateById(recommendedTemplate)?.category || recommendedTemplate}</b>
                {templateById(recommendedTemplate)?.name ? ` (${templateById(recommendedTemplate)?.name})` : ''}.
                {' '}All {totalTemplates} premium themes are free and editable.
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2 items-end">
            <div>
              <Label className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Template Category
              </Label>
              <Select
                value={templateCategory || '__all__'}
                onValueChange={(value) => onTemplateCategoryChange(value === '__all__' ? '' : value)}
              >
                <SelectTrigger className="mt-1 h-9 bg-background text-xs">
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All categories ({totalTemplates} templates)</SelectItem>
                  {templateCategories.map(({ category: cat, count }) => (
                    <SelectItem key={cat} value={cat}>
                      {cat} ({count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {businessTemplateCategory && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onTemplateCategoryChange(businessTemplateCategory)}
                className={`h-9 justify-start text-left text-[10px] leading-tight ${
                  templateCategory === businessTemplateCategory
                    ? 'border-brand bg-brand-soft/30 text-brand'
                    : 'border-border'
                }`}
                title={`Show templates for your business category: ${businessTemplateCategory}`}
              >
                <Sparkles className="w-3 h-3 mr-1 shrink-0" />
                <span className="truncate">My business category: {businessTemplateCategory}</span>
              </Button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-muted-foreground">
              Showing {templates.length} of {totalTemplates} templates. Tap one to preview it live on the right.
            </span>
            {templateCategory && (
              <button
                type="button"
                onClick={() => onTemplateCategoryChange('')}
                className="text-[10px] font-semibold text-brand hover:underline"
              >
                Show all
              </button>
            )}
          </div>

          {templates.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
              No templates found for <b>{templateCategory}</b>.{' '}
              <button
                type="button"
                onClick={() => onTemplateCategoryChange('')}
                className="font-semibold text-brand hover:underline"
              >
                Show all {totalTemplates} templates
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[430px] overflow-y-auto pr-1">
              {templates.map((tpl) => {
                const selected = selectedTemplate === tpl.id
                const recommended = tpl.id === recommendedTemplate
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => onSelectTemplate(tpl.id)}
                    className={`text-left rounded-lg border-2 overflow-hidden transition-all relative ${
                      selected
                        ? 'border-brand shadow-md'
                        : 'border-border hover:border-brand/40 hover:shadow-sm'
                    }`}
                  >
                    {recommended && (
                      <span className="absolute top-1.5 right-1.5 z-10 inline-flex items-center gap-0.5 text-[8px] font-black tracking-wider text-sky-700 bg-sky-100 border border-sky-300 rounded-full px-1.5 py-0.5">
                        <Sparkles className="w-2.5 h-2.5" />
                        AI pick
                      </span>
                    )}
                    {selected && (
                      <span className="absolute top-1.5 left-1.5 z-10 bg-brand text-brand-foreground rounded-full p-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                    <div style={{ height: '170px' }}>
                      <TemplateThumb seed={thumbSeed} id={tpl.id} color={tpl.color} />
                    </div>
                    <div className="px-2 py-1.5 border-t bg-card">
                      <div className="font-bold text-[10px] leading-tight text-navy truncate">
                        {tpl.emoji} {tpl.category}
                      </div>
                      <div className="text-[9px] leading-tight text-muted-foreground truncate">{tpl.name}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Selected theme
              </div>
              <div className="text-xs font-semibold truncate">
                {selectedMeta ? `${selectedMeta.emoji} ${selectedMeta.category} - ${selectedMeta.name}` : selectedTemplate}
              </div>
            </div>
            <Button
              type="button"
              size="sm"
              onClick={goNextFromTheme}
              className="bg-brand hover:bg-brand/90 text-brand-foreground h-8"
            >
              Continue with this theme
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* ================= PHASE 2: DETAILS ================= */}
      {phase === 2 && (
        <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold">Tell AI about your business</div>
              <p className="text-[10px] text-muted-foreground">
                Enter name, category and description - live suggestions come from the offline business database.
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onAutoFillDetails}
              className="h-7 text-[10px] border-brand/40 text-brand hover:bg-brand-soft/40"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Auto-fill details
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <Label htmlFor="studio-business-name">Business name *</Label>
              <Input
                id="studio-business-name"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="e.g. Sharma Kirana Store, City Dental Clinic, Men Power Supply Co."
                className="mt-1 bg-background"
                maxLength={120}
              />
            </div>

            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={onCategoryChange}>
                <SelectTrigger className="mt-1 bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_GROUPS.map((group) => (
                    <SelectGroup key={group.source}>
                      <SelectLabel>{group.label}</SelectLabel>
                      {group.items.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="studio-subcategory">Subcategory</Label>
              <Input
                id="studio-subcategory"
                value={subcategory}
                onChange={(e) => onSubcategoryChange(e.target.value)}
                placeholder={
                  subcategoryOptions.length > 0
                    ? `Choose or type (${subcategoryOptions.length} options)`
                    : 'e.g. Dental Clinic, Manpower Supply'
                }
                list={subcategoryListId}
                className="mt-1 bg-background"
              />
              <datalist id={subcategoryListId}>
                {Array.from(new Set([...suggestions.subcategories, ...subcategoryOptions])).map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="studio-description">Description *</Label>
              <Textarea
                id="studio-description"
                value={description}
                onChange={(e) => onDescriptionChange(e.target.value)}
                placeholder="Describe your business, products or services, and what makes it special..."
                className="mt-1 min-h-[90px] bg-background"
                maxLength={1200}
              />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="studio-tags">Tags / keywords</Label>
              <Input
                id="studio-tags"
                value={tags}
                onChange={(e) => onTagsChange(e.target.value)}
                placeholder="e.g. home delivery, fresh stock, trusted local shop"
                className="mt-1 bg-background"
              />
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="studio-requirement" className="text-[10px] font-semibold uppercase tracking-wide">
                  Your requirement / AI brief (optional)
                </Label>
                <span className="text-[10px] text-muted-foreground">
                  English or Hinglish - e.g. dental clinic with appointment booking
                </span>
              </div>
              <Textarea
                id="studio-requirement"
                value={requirement}
                onChange={(e) => onRequirementChange(e.target.value)}
                placeholder="Tell AI what to highlight: home delivery, wholesale orders, appointment booking, EMI, offers, service area, timings..."
                className="mt-1 min-h-[62px] bg-background text-xs"
                maxLength={600}
              />
            </div>
          </div>

          {/* Live AI suggestions - combines auto-created details */}
          <div className="rounded-lg border border-brand/20 bg-background/80 p-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold text-brand">
                <Sparkles className="w-3 h-3" />
                {detectedLabel}
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">
                {Math.round(direction.confidence * 100)}% match
              </span>
              <span className="text-[10px] text-muted-foreground">
                - {DB_TOTAL_RECORDS.toLocaleString('en-IN')} records ({DB_STATS.marketplaceCategories} categories,{' '}
                {DB_STATS.marketplaceSubcategories.toLocaleString('en-IN')} subcategories, {DB_STATS.archetypes} playbooks)
              </span>
            </div>

            <div className="mt-2 space-y-2.5">
              <div>
                <Label className="text-[10px] font-semibold uppercase tracking-wide">Suggested categories</Label>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {suggestions.categories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onUseSuggestedCategory(item)}
                      className={`${chipBase} ${item === category ? chipActive : chipIdle}`}
                    >
                      {item}
                      {item === category && <Check className="w-3 h-3" />}
                    </button>
                  ))}
                </div>
              </div>

              {suggestions.subcategories.length > 0 && (
                <div>
                  <Label className="text-[10px] font-semibold uppercase tracking-wide">Suggested subcategories</Label>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {suggestions.subcategories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onUseSuggestedSubcategory(item)}
                        className={`${chipBase} ${item === subcategory ? chipActive : chipIdle}`}
                      >
                        {item}
                        {item === subcategory && <Check className="w-3 h-3" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.tags.length > 0 && (
                <div>
                  <Label className="text-[10px] font-semibold uppercase tracking-wide">Suggested tags</Label>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {suggestions.tags.map((tag) => {
                      const active = selectedTags.includes(tag.toLowerCase())
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => onToggleSuggestedTag(tag)}
                          className={`${chipBase} ${active ? chipActive : chipIdle}`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          {tag}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {suggestions.descriptions.length > 0 && (
                <div>
                  <Label className="text-[10px] font-semibold uppercase tracking-wide">Suggested descriptions</Label>
                  <div className="grid gap-1.5 mt-1">
                    {suggestions.descriptions.map((text, index) => {
                      const active = description.trim() === text
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => onUseSuggestedDescription(text)}
                          className={`w-full text-left rounded-md border p-2 transition-colors ${
                            active
                              ? 'border-brand bg-brand-soft/25'
                              : 'border-border hover:border-brand/40 hover:bg-muted/40'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${active ? 'text-brand' : 'text-muted-foreground'}`}>
                              Option {index + 1}
                            </span>
                            {active && <Check className="w-3 h-3 text-brand ml-auto" />}
                          </div>
                          <p className="text-[10px] leading-relaxed text-foreground/85">{text}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onPhaseChange(1)}
              className="h-8 text-muted-foreground"
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" />
              Change theme
            </Button>
            <div className="flex items-center gap-2">
              {!detailsReady && (
                <span className="text-[10px] text-amber-600">Add a business name and description to continue</span>
              )}
              <Button
                type="button"
                size="sm"
                disabled={!detailsReady}
                onClick={() => onPhaseChange(3)}
                className="bg-brand hover:bg-brand/90 text-brand-foreground h-8"
              >
                Next: AI builds website
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PHASE 3: AI BUILDS WEBSITE ================= */}
      {phase === 3 && (
        <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5">
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand text-brand-foreground px-2 py-0.5 font-semibold">
                <Sparkles className="w-3 h-3" />
                {direction.label}
              </span>
              <span className="text-muted-foreground">{Math.round(direction.confidence * 100)}% match</span>
              <span className="text-muted-foreground">-</span>
              <span className="font-semibold text-navy">
                {selectedMeta ? `${selectedMeta.emoji} ${selectedMeta.category} - ${selectedMeta.name}` : selectedTemplate}
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{direction.reason}</p>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <div className="rounded-md border border-border/70 bg-background px-2 py-1.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-navy">
                  <Layers className="w-3 h-3 text-brand" /> Pages
                </div>
                <div className="text-[9px] text-muted-foreground truncate">
                  {selectedPages.map((page) => page.label).join(', ')}
                </div>
              </div>
              <div className="rounded-md border border-border/70 bg-background px-2 py-1.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-navy">
                  <Package className="w-3 h-3 text-brand" /> Offerings
                </div>
                <div className="text-[9px] text-muted-foreground truncate">
                  {direction.offerings.length} tailored products / services
                </div>
              </div>
              <div className="rounded-md border border-border/70 bg-background px-2 py-1.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-navy">
                  <ShieldCheck className="w-3 h-3 text-brand" /> Trust blocks
                </div>
                <div className="text-[9px] text-muted-foreground truncate">
                  {trustPoints} points, {processCount} steps, {faqCount} FAQs
                </div>
              </div>
              <div className="rounded-md border border-border/70 bg-background px-2 py-1.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-navy">
                  <ImageIcon className="w-3 h-3 text-brand" /> Visuals
                </div>
                <div className="text-[9px] text-muted-foreground truncate">
                  Theme imagery, gallery, products &amp; map link
                </div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {[
                'Hero & full page copy',
                'Menu & buttons',
                'WhatsApp + call links',
                'Products / menu cards',
                'FAQ & announcement',
                'SEO description'
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-background px-1.5 py-0.5 text-[9px] font-medium text-emerald-800"
                >
                  <Check className="w-2.5 h-2.5" /> {item}
                </span>
              ))}
            </div>
          </div>

          {contentOptions.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <Label className="text-[10px] font-semibold uppercase tracking-wide">
                  AI website style - choose one
                </Label>
                <span className="text-[10px] text-muted-foreground">AI applies it automatically when building</span>
              </div>
              <div className="grid gap-1.5">
                {contentOptions.map((option) => {
                  const active = selectedOption?.id === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onSelectContentOption(option.id)}
                      className={`w-full text-left rounded-lg border-2 p-2 transition-all ${
                        active
                          ? 'border-brand bg-brand-soft/25 shadow-sm'
                          : 'border-border bg-card hover:border-brand/40 hover:bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active ? 'border-brand bg-brand text-brand-foreground' : 'border-border bg-background'
                          }`}
                        >
                          {active && <Check className="w-2.5 h-2.5" />}
                        </span>
                        <span className="text-xs font-bold text-navy">{option.label}</span>
                        <span className="text-[10px] text-muted-foreground truncate">{option.focus}</span>
                      </div>
                      {option.cues.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {option.cues.map((cue) => (
                            <span
                              key={cue}
                              className="rounded-full bg-brand/10 px-1.5 py-0.5 text-[9px] font-semibold text-brand"
                            >
                              {cue}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="mt-1 space-y-0.5 text-[10px] leading-snug text-foreground/80">
                        <div className="line-clamp-2">
                          <span className="font-semibold">Hero:</span> {option.copy.heroTitle} - {option.copy.heroTagline}
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-muted-foreground">
                          <span>Button: <b className="text-foreground/80">{option.ctaLabel || '-'}</b></span>
                          <span>Second: <b className="text-foreground/80">{option.cta2Label || '-'}</b></span>
                          {option.studio.announcement && (
                            <span>Notice: <b className="text-foreground/80">{option.studio.announcement}</b></span>
                          )}
                          {(option.studio.highlights?.length || 0) > 0 && (
                            <span>{option.studio.highlights?.length} trust points</span>
                          )}
                          {(option.studio.faq?.length || 0) > 0 && <span>{option.studio.faq?.length} FAQs</span>}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onPhaseChange(2)}
              className="h-8 text-muted-foreground"
              disabled={busy}
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" />
              Edit details
            </Button>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onGenerate(false)}
                disabled={busy}
                className="h-8 border-brand/40 text-brand hover:bg-brand-soft/40"
              >
                {busy ? <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 mr-1" />}
                Create my website
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => onGenerate(true)}
                disabled={busy}
                className="h-8 bg-brand hover:bg-brand/90 text-brand-foreground"
              >
                {busy ? <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" /> : <Globe className="w-3.5 h-3.5 mr-1" />}
                Create &amp; publish
              </Button>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {autoCreated
              ? 'Website generated - review the preview on the right, or regenerate any time. Every field stays editable.'
              : 'AI will fill template, colours, typography, copy, gallery visuals, products, buttons, links and trust blocks. Add phone and address before publishing.'}
          </p>
        </div>
      )}
    </div>
  )
}
