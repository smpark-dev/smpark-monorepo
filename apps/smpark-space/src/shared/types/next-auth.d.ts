import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id?: string;
    provider?: string;
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
    // 구글·깃허브가 본인 것이라고 확인한 이메일
    verifiedEmail?: string;
    // refresh 실패 표시(refreshSmparkToken)
    error?: string;
  }
}

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: {
      id: string;
    } & DefaultSession['user'];
    provider?: string;
    error?: string;
  }
}
