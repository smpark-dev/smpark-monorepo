import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

import type { NextRequest } from 'next/server';

// 이미 로그인한 사람이 로그인 화면을 열면 홈으로 보낸다.
// 로그인해야만 볼 수 있는 페이지는 없다(내 기록은 로그인하지 않으면 이 브라우저의 기록을 보여 주고,
// 계정의 기록은 API가 로그인을 확인한다). 그런 페이지가 생기면 matcher에 더한다.
export const proxy = async (req: NextRequest) => {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  // refresh에 실패한 세션은 로그인 안 된 것으로 본다. 다시 로그인할 수 있어야 한다
  if (!token || token.error) return NextResponse.next();
  return NextResponse.redirect(new URL('/', req.url));
};

// 모든 주소에서 부르면 미리 만들어 둔 페이지와 그림에도 매번 서버가 일하게 된다
export const config = { matcher: ['/login'] };
