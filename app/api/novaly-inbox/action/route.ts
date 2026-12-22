import { NextRequest, NextResponse } from 'next/server'

const BACKEND = process.env.NOVALY_INBOX_BACKEND_URL
const TOKEN = process.env.NOVALY_INBOX_BACKEND_TOKEN

export async function POST(request: NextRequest) {
  if (!BACKEND || !TOKEN) {
    return NextResponse.json({ ok: false, message: 'Inbox non configuré' }, { status: 503 })
  }
  try {
    const payload = await request.json()
    const response = await fetch(`${BACKEND}/api/action`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    })
    const body = await response.text()
    return new NextResponse(body, {
      status: response.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    })
  } catch {
    return NextResponse.json({ ok: false, message: 'Action Inbox indisponible' }, { status: 503 })
  }
}
