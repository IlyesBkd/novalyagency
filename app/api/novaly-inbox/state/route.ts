import { NextResponse } from 'next/server'

const BACKEND = process.env.NOVALY_INBOX_BACKEND_URL
const TOKEN = process.env.NOVALY_INBOX_BACKEND_TOKEN

export async function GET() {
  if (!BACKEND || !TOKEN) {
    return NextResponse.json({ ok: false, message: 'Inbox non configuré' }, { status: 503 })
  }
  try {
    const response = await fetch(`${BACKEND}/api/state`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      cache: 'no-store',
    })
    const body = await response.text()
    return new NextResponse(body, {
      status: response.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    })
  } catch {
    return NextResponse.json({ ok: false, message: 'Passerelle Inbox indisponible' }, { status: 503 })
  }
}
