import { NextRequest } from 'next/server'
import { authorized, denied, failure, upstream, validOrigin } from '@/app/_inbox/http'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  if (!authorized(req)) return denied()
  if (
    !validOrigin(req) ||
    req.headers.get('x-novaly-inbox') !== '2' ||
    req.nextUrl.search ||
    req.headers.get('content-type')?.split(';')[0].trim() !== 'application/json'
  )
    return failure(403, 'Origine ou version incorrecte.')
  try {
    if (Number(req.headers.get('content-length')) > 65536) return failure(413, 'Contenu trop volumineux.')
    const body = await req.text()
    if (Buffer.byteLength(body) > 65536) return failure(413, 'Contenu trop volumineux.')
    const p = JSON.parse(body)
    if (
      !Number.isSafeInteger(p?.pid) ||
      p.pid < 1 ||
      typeof p.version !== 'string' ||
      !/^[a-f0-9]{64}$/.test(p.version) ||
      ![
        'seen',
        'note',
        'follow',
        'meeting',
        'interest',
        'archive',
        'mobile',
        'resume',
        'edit',
        'analyze',
        'transcribe',
        'rewrite',
        'draft',
        'send',
      ].includes(p.action)
    )
      return failure(400, 'Action invalide.')
    return upstream('action', '', JSON.stringify(p))
  } catch {
    return failure(400, 'Action mal formée.')
  }
}
