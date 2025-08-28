// Next.js Middleware - Authentication and CORS handling (src/middleware.ts)
// Middleware runs on the Edge Runtime before requests reach your pages/API routes
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Next.js Middleware - Main middleware function for auth and CORS
// Runs on Edge Runtime (lightweight, fast)
export function middleware(request: NextRequest) {
  // Example: Authentication check
  const token = request.cookies.get('auth_token');
  
  // Protect API routes (except GET requests)
  if (request.nextUrl.pathname.startsWith('/api/orders') && 
      !['GET', 'OPTIONS', 'HEAD'].includes(request.method)) {
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
  }
  
  // Add CORS headers for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const response = NextResponse.next();
    
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    return response;
  }
  
  return NextResponse.next();
}

// Next.js Middleware - Configuration for which routes middleware runs on
// This matcher defines the routes where the middleware should execute
export const config = {
  matcher: [
    '/api/:path*', // All API routes
    '/orders/:path*', // All order-related routes
  ],
};
