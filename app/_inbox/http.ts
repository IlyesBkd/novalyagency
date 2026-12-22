import { timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

export const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
  Vary: 'Authorization',
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
}

// The document and both API routes authenticate independently of middleware.
export function authorized(req: NextRequest) {
  const user = process.env.NOVALY_INBOX_USER,
    pass = process.env.NOVALY_INBOX_PASSWORD
  if (!user || !pass) return false
  const got = Buffer.from(req.headers.get('authorization') || '')
  const expected = Buffer.from('Basic ' + Buffer.from(`${user}:${pass}`, 'utf8').toString('base64'))
  return got.length === expected.length && timingSafeEqual(got, expected)
}
export function denied() {
  return new NextResponse('Authentification requise', {
    status: 401,
    headers: { ...privateHeaders, 'WWW-Authenticate': 'Basic realm="Novaly Inbox", charset="UTF-8"' },
  })
}
export function failure(status: number, message: string) {
  return NextResponse.json({ ok: false, message }, { status, headers: privateHeaders })
}
export function validOrigin(req: NextRequest) {
  const origin = req.headers.get('origin'),
    host = req.headers.get('host'),
    site = req.headers.get('sec-fetch-site')
  if (!origin || !host || (site && site !== 'same-origin')) return false
  const local = /^(?:localhost|127\.0\.0\.1)(?::[0-9]+)?$/.test(host) && !process.env.VERCEL
  return (
    origin === (local ? 'http://' : 'https://') + host &&
    (local || host === 'www.novalyagency.com' || host === 'novalyagency.com')
  )
}

// Never forward credentials, cookies, Origin, or a free-form upstream path from a browser.
export async function upstream(path: 'state' | 'action', query = '', body?: string) {
  const base = process.env.NOVALY_INBOX_BACKEND_URL?.replace(/\/+$/, ''),
    token = process.env.NOVALY_INBOX_BACKEND_TOKEN
  if (!base || !token) return failure(503, 'Inbox non configurée.')
  try {
    const dest = new URL(`${base}/api/${path}${query}`)
    if (dest.protocol !== 'https:' && (process.env.VERCEL || dest.hostname !== '127.0.0.1'))
      throw new Error()
    const response = await fetch(dest, {
      method: body === undefined ? 'GET' : 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(path === 'action' ? 54000 : 13000),
    })
    if (!response.headers.get('content-type')?.includes('application/json') || response.status === 401)
      throw new Error()
    const data = await response.json()
    if (typeof data?.ok !== 'boolean') throw new Error()
    return NextResponse.json(data, { status: response.status, headers: privateHeaders })
  } catch {
    return failure(
      503,
      path === 'state'
        ? 'Lecture indisponible.'
        : 'Résultat indisponible. Consulte le fil sans rejouer l’action.',
    )
  }
}
