import { createHash } from 'crypto';
import { jwtVerify } from 'jose';

import type { JWTVerifyGetKey } from 'jose';

// 채팅 관리자의 로그인 표. 인증 서버의 CHAT_TICKET_AUDIENCE와 같은 값이어야 한다
export const CHAT_TICKET_AUDIENCE = 'smpark-chat-login';

export type ChatTicket = { clientId: string; sub: string; version: string };

/**
 * 인증 서버가 준 로그인 표를 확인한다. 표는 "이 사람이 이 사이트의 채팅 관리자"라는 1분짜리 확인서다.
 * 주소에 담겨 오므로 남이 볼 수 있다. 그래서 로그인을 시작한 브라우저만 아는 값(codeVerifier)이 있어야 쓴다(PKCE).
 */
export const createChatTicketVerifier =
  (keys: JWTVerifyGetKey, issuer: string) =>
  async (ticket: string, codeVerifier: string): Promise<ChatTicket> => {
    const { payload } = await jwtVerify(ticket, keys, {
      algorithms: ['RS256'],
      issuer,
      audience: CHAT_TICKET_AUDIENCE,
      requiredClaims: ['exp', 'sub', 'client_id', 'code_challenge', 'version'],
    });
    const challenge = createHash('sha256').update(codeVerifier).digest('base64url');
    if (challenge !== payload.code_challenge) throw new Error('Code verifier does not match');
    return {
      clientId: String(payload.client_id),
      sub: payload.sub ?? '',
      version: String(payload.version),
    };
  };
