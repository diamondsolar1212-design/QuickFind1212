'use client'

import { Check, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { RequirementContentOption } from '@/lib/website-requirement-content'

interface Props {
  requirement: string
  onRequirementChange: (value: string) => void
  options: RequirementContentOption[]
  selectedId: string
  onSelect: (id: string) => void
  onApply: () => void
  /** Tighter copy for the Business Details step. */
  compact?: boolean
}

/**
 * Inbuilt AI content writer: the provider describes what they want, the
 * rule-based generator produces three complete content options, and the
 * provider picks one to apply. Every field stays editable afterwards.
 */
export function AiContentPanel({
  requirement,
  onRequirementChange,
  options,
  selectedId,
  onSelect,
  onApply,
  compact = false
}: Props) {
  const selected = options.find((option) => option.id === selectedId) || options[0]

  return (
    <div className="rounded-xl border border-brand/25 bg-gradient-to-br from-brand-soft/40 via-background to-background p-3">
      <div className="flex items-start gap-2.5">
        <span className="w-7 h-7 rounded-full bg-brand text-brand-foreground flex items-center justify-center shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold">Inbuilt AI content writer</div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            Tell AI what your website should highlight. It writes the full content — headings, about text,
            buttons, trust points, FAQs and announcements — then you choose the option you like and apply it.
          </p>
        </div>
      </div>

      <div className="mt-2.5 space-y-2">
        <Label htmlFor="ai-content-requirement" className="text-[10px] font-semibold uppercase tracking-wide">
          Your requirement
        </Label>
        <Textarea
          id="ai-content-requirement"
          value={requirement}
          onChange={(e) => onRequirementChange(e.target.value)}
          placeholder="Describe your business and what to highlight — e.g. dental clinic with appointment booking, saree boutique with wedding collection, CA firm for GST & tax filing, or kirana store with home delivery."
          className="min-h-[64px] text-xs bg-background"
          maxLength={600}
        />
        <p className="text-[10px] text-muted-foreground">
          Works offline with built-in rules — no external AI key needed. Type a few words and options appear below.
        </p>
      </div>

      {options.length > 0 && (
        <>
          {selected?.detectedType && (
            <div className="mt-2 flex items-center gap-1.5 text-[10px]">
              <span className="font-semibold uppercase tracking-wide text-muted-foreground">Recognised business type:</span>
              <span className="rounded-full bg-brand/10 px-2 py-0.5 font-semibold text-brand">{selected.detectedType}</span>
            </div>
          )}
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label className="text-[10px] font-semibold uppercase tracking-wide">
                AI-generated content options
              </Label>
              <span className="text-[10px] text-muted-foreground">Choose one to apply</span>
            </div>
            <div className="space-y-2">
              {options.map((option) => {
                const active = selected?.id === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelect(option.id)}
                    className={`w-full text-left rounded-lg border-2 p-2.5 transition-all ${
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
                      <div className="mt-1.5 flex flex-wrap gap-1">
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
                    <div className={`mt-1.5 space-y-0.5 text-[10px] leading-snug text-foreground/80 ${compact ? 'line-clamp-2' : ''}`}>
                      <div><span className="font-semibold">Hero:</span> {option.copy.heroTitle} — {option.copy.heroTagline}</div>
                      <div><span className="font-semibold">About:</span> {option.copy.aboutTitle} · {option.copy.aboutText}</div>
                      <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-muted-foreground">
                        <span>Button: <b className="text-foreground/80">{option.ctaLabel || '—'}</b></span>
                        <span>Second: <b className="text-foreground/80">{option.cta2Label || '—'}</b></span>
                        {option.studio.announcement && <span>Notice: <b className="text-foreground/80">{option.studio.announcement}</b></span>}
                        {(option.studio.highlights?.length || 0) > 0 && (
                          <span>{option.studio.highlights?.length} trust points</span>
                        )}
                        {(option.studio.faq?.length || 0) > 0 && (
                          <span>{option.studio.faq?.length} FAQs</span>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={onApply}
              disabled={!selected}
              className="bg-brand hover:bg-brand/90 text-brand-foreground h-8"
            >
              <Check className="w-3.5 h-3.5 mr-1" />
              Apply selected content
            </Button>
            <span className="text-[10px] text-muted-foreground">
              Applies all website text, buttons, links and trust blocks. You can edit every field afterwards.
            </span>
          </div>
        </>
      )}
    </div>
  )
}
