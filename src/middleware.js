import { NextResponse } from 'next/server';

export function middleware(req) {
  const token = req.cookies.get('token')?.value;

  const isApi = req.nextUrl.pathname.startsWith('/api');

  // ❌ No token
  if (!token) {
    // 👉 For API → return JSON
    if (isApi) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 👉 For pages → redirect
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/users/:path*',
  ],
};