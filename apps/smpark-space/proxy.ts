import { NextRequest } from 'next/server';

import { authMiddleware } from '@/shared/middleware';

// Next 16부터 middleware는 proxy로 이름이 바뀌었다(Node.js 런타임에서 실행).
// CSP 같은 보안 헤더는 모든 응답에 붙어야 해서 next.config.mjs에 둔다.
export const proxy = (req: NextRequest) => authMiddleware(req);

// 특정 경로에 대해 미들웨어 적용
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
