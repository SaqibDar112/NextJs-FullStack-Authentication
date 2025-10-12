import { redirect } from 'next/dist/server/api-utils';
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPublicPath = path === '/login' || path  === '/signup';
  const token = request.cookies.get('token')?.value || '';

  // checking whether user user will get access to website by verifying his login if loggedIn--yes else--no
  if(isPublicPath && token){
    return NextResponse.redirect(new URL('/',request.url));
  }
  if(!isPublicPath && !token){
    return NextResponse.redirect(new URL('/login',request.url));
  }
}
 
// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/',
    '/profile/:path*',
    '/login',
    '/signup',
  ]
}