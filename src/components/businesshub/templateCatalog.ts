import { Sparkles } from 'lucide-react'
import { PREMIUM_TEMPLATES } from '@/lib/premium-templates/meta'

export interface TemplateChoice {
  id: string
  icon: typeof Sparkles
  /** Translation key for the base layouts, plain label for designer skins. */
  name: string
  desc: string
  /** Industry/category the template is built for. */
  category: string
  color: string
  emoji: string
  premium: boolean
  designer: boolean
  /** Rendered by the rule-based site engine, so the layout follows the data. */
  engine: boolean
  /** One of the 61 single-file premium templates in public/premium-templates. */
  premiumSite: boolean
}

// New listings only choose between the 61 premium single-file templates.
// Legacy renderers stay in the engine so existing published sites keep working,
// but legacy template choices are no longer offered in the wizard or picker.
export const TEMPLATES: TemplateChoice[] = PREMIUM_TEMPLATES.map((tpl) => ({
  id: tpl.id,
  icon: Sparkles,
  name: tpl.name,
  desc: tpl.desc,
  category: tpl.category,
  color: tpl.color,
  emoji: tpl.emoji,
  premium: true,
  designer: true,
  engine: false,
  premiumSite: true
}))

/** The premium website templates new listings and owners choose between. */
export const SITE_TEMPLATES: TemplateChoice[] = TEMPLATES

export function templateById(id: string): TemplateChoice | undefined {
  return TEMPLATES.find((tpl) => tpl.id === id)
}
