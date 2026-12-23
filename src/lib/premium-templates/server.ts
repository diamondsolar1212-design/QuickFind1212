// Server-only loader for the untouched premium template files.
import fs from 'node:fs'
import path from 'node:path'
import { isPremiumTemplate } from './meta'

const cache = new Map<string, string>()

function templatePath(id: string): string {
  return path.join(process.cwd(), 'public', 'premium-templates', id, 'index.html')
}

/** Reads public/premium-templates/<id>/index.html (cached). */
export function readPremiumTemplateHtmlSync(id: string | null | undefined): string | null {
  const key = String(id || '')
  if (!key || !isPremiumTemplate(key)) return null
  const hit = cache.get(key)
  if (hit != null) return hit
  try {
    const html = fs.readFileSync(templatePath(key), 'utf8')
    cache.set(key, html)
    return html
  } catch {
    return null
  }
}

export async function readPremiumTemplateHtml(id: string | null | undefined): Promise<string | null> {
  const key = String(id || '')
  if (!key || !isPremiumTemplate(key)) return null
  const hit = cache.get(key)
  if (hit != null) return hit
  try {
    const html = await fs.promises.readFile(templatePath(key), 'utf8')
    cache.set(key, html)
    return html
  } catch {
    return null
  }
}
