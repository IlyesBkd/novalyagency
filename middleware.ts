import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const inboxPath = request.nextUrl.pathname.startsWith('/novaly-inbox-7f3c9a') ||
    request.nextUrl.pathname.startsWith('/api/novaly-inbox/')
  if (inboxPath) {
    const user = process.env.NOVALY_INBOX_USER
    const password = process.env.NOVALY_INBOX_PASSWORD
    const expected = user && password ? `Basic ${btoa(`${user}:${password}`)}` : ''
    if (!expected || request.headers.get('authorization') !== expected) {
      return new NextResponse('Authentification requise', {
        status: 401,
        headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'WWW-Authenticate': 'Basic realm="Novaly Inbox", charset="UTF-8"' },
      })
    }
    // The inbox supplies its own restrictive CSP. No public-site analytics policies here.
    return NextResponse.next()
  }
  const response = NextResponse.next()
  
  // Autorise GTM + GA4 + Google Ads + Vercel Analytics
  const csp = [
    "default-src 'self'",
    // Scripts
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://app.cal.com https://us-assets.i.posthog.com https://eu-assets.i.posthog.com https://va.vercel-scripts.com",
    "script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://app.cal.com https://us-assets.i.posthog.com https://eu-assets.i.posthog.com https://va.vercel-scripts.com",
    // Styles
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com https://app.cal.com",
    // Fonts
    "font-src 'self' https://fonts.gstatic.com https://app.cal.com",
    // Images
    "img-src 'self' data: https: blob:",
    // Connections (API calls) - Google Ads needs multiple domains for conversion tracking
    "connect-src 'self' https://www.google.com https://*.google.com https://*.google.co.uk https://*.google.fr https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://*.analytics.google.com https://*.googleapis.com https://*.g.doubleclick.net https://*.doubleclick.net https://www.googleadservices.com https://googleads.g.doubleclick.net https://app.cal.com https://us.i.posthog.com https://us-assets.i.posthog.com https://eu.i.posthog.com https://eu-assets.i.posthog.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://demo.novalyagency.com",
    // Frames
    "frame-src 'self' https://www.googletagmanager.com https://app.cal.com https://www.google.com https://demo.novalyagency.com",
  ].join("; ")
  
  response.headers.set('Content-Security-Policy', csp)
  
  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
