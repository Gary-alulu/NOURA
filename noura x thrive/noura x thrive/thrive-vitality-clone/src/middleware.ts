import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protected admin routes
  const protectedRoutes = ['/admin', '/admin/bookings', '/admin/calendar', '/admin/services', '/admin/reports', '/admin/settings']
  
  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  
  // Get the session token from cookies
  const sessionToken = request.cookies.get('next-auth.session-token') || request.cookies.get('__Secure-next-auth.session-token')
  
  // If it's a protected route and there's no session token, redirect to login
  if (isProtectedRoute && !sessionToken) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }
  
  // If it's the login page and there's a session token, redirect to admin dashboard
  if (pathname === '/admin/login' && sessionToken) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
  ],
}