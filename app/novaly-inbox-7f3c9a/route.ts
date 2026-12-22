import { randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { NextRequest, NextResponse } from 'next/server'
import { authorized, denied, privateHeaders } from '@/app/_inbox/http'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// A private standalone document: never mount the site's analytics, tags or service scripts here.
function documentSource() {
  const template = readFileSync(join(process.cwd(), 'app/novaly-inbox-7f3c9a/inbox.html'), 'utf8')
  const client = readFileSync(join(process.cwd(), 'app/novaly-inbox-7f3c9a/inbox.js'), 'utf8')
  const style = readFileSync(join(process.cwd(), 'app/novaly-inbox-7f3c9a/inbox.css'), 'utf8')
  const font = readFileSync(join(process.cwd(), 'app/novaly-inbox-7f3c9a/inter.b64'), 'utf8').trim()
  return template
    .replace('%STYLE%', () => style)
    .replace('%FONT%', () => font)
    .replace('%JS%', () => client)
}
let shell: string | undefined
export function GET(req: NextRequest) {
  if (!authorized(req)) return denied()
  const nonce = randomBytes(24).toString('base64')
  const csp = [
    "default-src 'none'",
    `script-src 'nonce-${nonce}'`,
    `style-src 'nonce-${nonce}'`,
    "connect-src 'self'",
    'font-src data:',
    'img-src data:',
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
  ].join('; ')
  shell ??= documentSource()
  return new NextResponse(
    shell.replace(/%NONCE%/g, () => nonce),
    {
      headers: {
        ...privateHeaders,
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': csp,
      },
    },
  )
}
