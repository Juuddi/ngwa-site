import { NextResponse, type NextRequest } from 'next/server';

// Terminal clients get the site as plain text (see app/plain/route.ts). Browsers pass straight through.
const TEXT_CLIENTS = /^(curl|wget|httpie|http|fetch|xh|aria2)\b/i;

export function proxy(request: NextRequest) {
  const ua = request.headers.get('user-agent') ?? '';
  if (!TEXT_CLIENTS.test(ua) || request.headers.get('accept')?.includes('text/html')) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.searchParams.set('path', request.nextUrl.pathname);
  url.pathname = '/plain';
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes, the plain route itself, generated icons and OG images, and any
  // path with a file extension (robots.txt, sitemap.xml, manifest.webmanifest, icon.svg, ...).
  matcher: ['/((?!_next|api|plain|apple-icon|icon|.*opengraph-image|.*twitter-image|.*\\..*).*)'],
};
