import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Stock photos are downloaded *after* `next build`, so Next's static public/
// manifest does not know about them. Serving the cache through this route keeps
// fresh downloads working in production while staying on the same origin.
const CONTENT_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif'
}

const FILE_NAME = /^[a-f0-9]{20}\.(jpg|png|webp|avif)$/

export async function GET(_request: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  if (!FILE_NAME.test(file)) {
    return new NextResponse('Not found', { status: 404 })
  }
  const ext = file.split('.').pop() || ''
  try {
    const buffer = await readFile(path.join(process.cwd(), 'public', 'uploads', 'stock', file))
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': CONTENT_TYPES[ext] || 'application/octet-stream',
        'Content-Length': String(buffer.length),
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
