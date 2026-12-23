import { jwtVerify } from 'jose';

import type { JWTVerifyGetKey } from 'jose';

// 인증 서버의 CHAT_ALERT_AUDIENCE와 같은 값이어야 한다
export const CHAT_ALERT_AUDIENCE = 'smpark-chat-alerts';

/**
 * 답을 기다리는 대화를 묻는 것이 인증 서버인지 확인한다. 이 서명을 할 수 있는 것은 개인키를 가진 인증 서버뿐이다.
 * 사용자에게 주는 토큰도 같은 키로 서명하므로, 받는 곳의 이름(aud)이 다른 것은 받지 않는다.
 */
export const createChatAlertVerifier =
  (keys: JWTVerifyGetKey, issuer: string) =>
  async (token: string): Promise<void> => {
    await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      issuer,
      audience: CHAT_ALERT_AUDIENCE,
      requiredClaims: ['exp'],
    });
  };
