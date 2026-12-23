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
        'suggest',
        'refine',
        'send',
        'direct',
      ].includes(p.action)
    )
      return failure(400, 'Action invalide.')
    if (
      p.action === 'suggest' &&
      (typeof p.turn !== 'string' || !/^[a-f0-9]{64}$/.test(p.turn) || Object.keys(p).length !== 4)
    )
      return failure(400, 'Proposition invalide.')
    if (
      p.action === 'refine' &&
      (Object.keys(p).length !== 7 ||
        typeof p.turn !== 'string' ||
        !/^[a-f0-9]{64}$/.test(p.turn) ||
        typeof p.analysisKey !== 'string' ||
        !/^[a-f0-9]{64}$/.test(p.analysisKey) ||
        typeof p.proposal !== 'string' ||
        !p.proposal.trim() ||
        [...p.proposal].length > 4096 ||
        typeof p.instruction !== 'string' ||
        !p.instruction.trim() ||
        [...p.instruction].length > 1600)
    )
      return failure(400, 'Révision invalide.')
    if (
      p.action === 'direct' &&
      (typeof p.text !== 'string' ||
        !p.text.trim() ||
        p.text.length > 8192 ||
        typeof p.turn !== 'string' ||
        !/^[a-f0-9]{64}$/.test(p.turn) ||
        Object.keys(p).length !== 5)
    )
      return failure(400, 'Message ou destinataire invalide.')
    return upstream('action', '', JSON.stringify(p))
  } catch {
    return failure(400, 'Action mal formée.')
  }
}
