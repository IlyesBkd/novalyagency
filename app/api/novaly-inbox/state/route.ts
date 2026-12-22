import { NextRequest } from 'next/server'
import { authorized, denied, failure, upstream } from '@/app/_inbox/http'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export async function GET(req: NextRequest) {
  if (!authorized(req)) return denied()
  const q = req.nextUrl.searchParams
  for (const key of Array.from(q.keys())) {
    if (!['view', 'pid', 'since'].includes(key) || q.getAll(key).length !== 1)
      return failure(400, 'Requête incorrecte.')
  }
  const view = q.get('view') ?? 'index',
    pid = q.get('pid'),
    since = q.get('since')
  if (
    !['index', 'thread', 'profile', 'book', 'texts'].includes(view) ||
    (['thread', 'profile'].includes(view)
      ? pid === null || !/^[1-9][0-9]{0,15}$/.test(pid)
      : pid !== null) ||
    (since !== null && (view !== 'index' || !/^[a-f0-9]{64}$/.test(since)))
  )
    return failure(400, 'Vue incorrecte.')
  return upstream('state', q.size ? '?' + q.toString() : '')
}
