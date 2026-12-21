import { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import { v4 as uuidv4 } from 'uuid';

import { refreshSmparkToken } from './refreshSmparkToken';
import { revokeSmparkToken } from './revokeSmparkToken';

export const nextAuthOptions: NextAuthOptions = {
  providers: [
    Google({
      clientId: process.env.SPACE_GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.SPACE_GOOGLE_CLIENT_SECRET as string,
      authorization: { params: { access_type: 'offline' } },
    }),
    GitHub({
      clientId: process.env.SPACE_GITHUB_CLIENT_ID as string,
      clientSecret: process.env.SPACE_GITHUB_CLIENT_SECRET as string,
      // GitHub OAuth 앱은 PKCE(S256)를 지원한다(공식 문서 "Authorizing OAuth apps").
      // NextAuth의 GitHub provider 기본값은 ['state']뿐이라 직접 켠다. (Google은 기본값이 이미 pkce·state)
      checks: ['pkce', 'state'],
    }),
    Credentials({
      id: 'guest',
      name: "Smpark's Guest",
      credentials: {},
      async authorize() {
        const uuid = uuidv4();
        const guestUser = {
          id: uuid,
          name: `Guest_${Date.now() + uuid.slice(0, 4)}`,
        };

        return guestUser;
      },
    }),
    {
      id: 'smpark',
      name: "Smpark's Oauth2.0",
      type: 'oauth',
      version: '2.0',
      authorization: {
        url: `${process.env.SMPARK_OAUTH_BASE_URI}/oauth/authorize`,
        params: {
          client_id: process.env.SPACE_SMPARK_CLIENT_ID,
          redirect_uri: process.env.SMPARK_CLIENT_REDIRECT_URI,
          response_type: 'code',
          state: uuidv4(),
          scope: 'openid name email',
        },
      },
      token: `${process.env.SMPARK_OAUTH_BASE_URI}/oauth/token`,
      clientId: process.env.SPACE_SMPARK_CLIENT_ID,
      clientSecret: process.env.SPACE_SMPARK_CLIENT_SECRET,
      // pkce: NextAuth가 로그인마다 code_verifier를 만들어 쿠키에 두고, 인가 요청에는 그 해시(S256)를,
      // 토큰 요청에는 code_verifier를 보낸다. smpark OAuth 서버는 PKCE를 필수로 요구한다.
      checks: ['pkce', 'state'],
      idToken: false,
      // 사용자 정보는 사용자를 관리하는 인증 서버가 준다(동의한 항목만). 예전에는 리소스 서버의 /auth/scope였다
      userinfo: `${process.env.SMPARK_OAUTH_BASE_URI}/oauth/userinfo`,

      profile(profile) {
        return {
          // sub는 항상 온다(id는 사용자가 동의했을 때만 온다)
          id: profile.id ?? profile.sub,
          name: profile.name,
          email: profile.email,
        };
      },
    },
  ],
  events: {
    // 로그아웃하면 smpark 서버에 refresh 토큰 폐기를 요청한다(남은 토큰으로 다시 갱신되지 않게)
    async signOut({ token }) {
      if (token?.provider === 'smpark') {
        await revokeSmparkToken(token.refreshToken);
      }
    },
  },
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && user) {
        return {
          ...token,
          id: user.id,
          provider: account.provider,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          expiresAt: account.expires_at,
        };
      }

      // smpark 로그인이고 access 토큰이 만료됐으면 갱신한다(이미 실패한 세션은 다시 시도하지 않는다)
      if (
        token.provider === 'smpark' &&
        !token.error &&
        token.expiresAt &&
        Date.now() >= Number(token.expiresAt)
      ) {
        return refreshSmparkToken(token);
      }

      return token;
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
        },
        provider: token.provider,
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
        error: token.error,
      };
    },
  },
};
