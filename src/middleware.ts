import { NextRequest, NextResponse } from 'next/server';

/**
 * Next.js Middleware
 * Handles authentication, redirects, and other request-level logic
 */

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Add request ID header for logging
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-request-id', crypto.randomUUID());

  // Example: Redirect old URLs to new ones
  if (pathname === '/old-booking') {
    return NextResponse.redirect(new URL('/booking', request.url));
  }

  if (pathname === '/old-services') {
    return NextResponse.redirect(new URL('/services', request.url));
  }

  // Example: Add security headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Security Headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set(
    'Referrer-Policy',
    'strict-origin-when-cross-origin'
  );
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  );

  // CORS headers (if needed)
  if (pathname.startsWith('/api/')) {
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization'
    );
  }

  return response;
}

/**
 * Configure which routes to run middleware on
 * This is more efficient than running middleware on all routes
 */
export const config = {
  matcher: [
    // Match all request paths except static files and images
    '/((?!_next|static|public|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
