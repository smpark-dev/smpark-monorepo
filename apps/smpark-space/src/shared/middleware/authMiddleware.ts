import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export const authMiddleware = async (req: NextRequest) => {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const { pathname } = req.nextUrl;

  // path외 정적파일 경로가 나타남에 필터링
  const staticPaths = [
    '/_next', // Next.js 정적 파일
    '/imgs', // 이미지 파일 경로
    '/favicon.ico', // Favicon 파일 경로
    '/api/auth',
    '/sitemap.xml',
    '/robots.txt',
  ];
  if (staticPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // refresh에 실패한 세션은 로그인 안 된 것으로 본다(클라이언트가 곧 로그아웃시킨다).
  // 이렇게 해야 /login → / → /login으로 계속 튕기지 않는다.
  const isSignedIn = Boolean(token) && !token?.error;

  if (!isSignedIn) {
    // 로그인 없이 볼 수 있는 페이지: 홈, 로그인, 공부 노트(/topics 아래 전부),
    // 내 기록(로그인하지 않으면 이 브라우저에 둔 기록을 보여 준다)
    const isPublic =
      pathname === '/' ||
      pathname === '/login' ||
      pathname === '/topics' ||
      pathname === '/my' ||
      pathname.startsWith('/topics/');
    if (isPublic) {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (pathname === '/login') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
};
