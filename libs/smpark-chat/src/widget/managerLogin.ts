import { RequestError, trimSlash } from '../core/request';

// 사이트 주소 뒤에 ?smpchat=login 을 붙여 들어오면 로그인을 시작한다
const START = 'smpchat';
// 로그인을 마친 인증 서버가 돌아올 주소에 붙여 주는 표
const TICKET = 'smpchat_ticket';

type Saved = { token: string; expiresAt: number };

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

/** 주소에서 우리 것만 뺀다. 새로고침하거나 주소를 복사해도 다시 쓰이지 않는다 */
const takeParam = (name: string) => {
  const url = new URL(window.location.href);
  const value = url.searchParams.get(name);
  if (value === null) return undefined;
  url.searchParams.delete(name);
  window.history.replaceState(window.history.state, '', url);
  return value;
};

/**
 * 서버가 없는 사이트에서 답하는 사람이 smpark로 로그인하는 길. getToken을 적은 사이트는 쓰지 않는다.
 * 1. 비밀 값을 만들어 이 탭에만 두고, 그 해시만 들고 로그인하러 간다(PKCE)
 * 2. 1분짜리 표를 받아 돌아온다
 * 3. 표와 비밀 값을 채팅 토큰으로 바꾼다. 표만 훔쳐서는 바꿀 수 없다
 */
export const createManagerLogin = (serverUrl: string, clientId: string) => {
  const api = (path: string) => `${trimSlash(serverUrl)}/chat/manage${path}`;
  const tokenKey = `smpchat:${clientId}:manager`;
  const verifierKey = `smpchat:${clientId}:verifier`;

  const read = (): Saved | undefined => {
    try {
      const saved = JSON.parse(localStorage.getItem(tokenKey) ?? 'null') as Saved | null;
      return saved && saved.expiresAt > Date.now() ? saved : undefined;
    } catch {
      return undefined;
    }
  };
  const forget = () => {
    try {
      localStorage.removeItem(tokenKey);
    } catch {
      // 저장을 막아 둔 브라우저다. 지울 것도 없다
    }
  };

  const start = async () => {
    const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    sessionStorage.setItem(verifierKey, verifier);
    const query = new URLSearchParams({
      client_id: clientId,
      return_url: window.location.href,
      code_challenge: base64url(new Uint8Array(hash)),
    });
    window.location.assign(`${api('/login')}?${query}`);
  };

  const exchange = async (ticket: string) => {
    const codeVerifier = sessionStorage.getItem(verifierKey);
    // 이 탭에서 시작한 로그인이 아니다. 남이 보낸 링크로 남의 계정에 들어가지 않게 한다
    if (!codeVerifier) return undefined;
    sessionStorage.removeItem(verifierKey);
    const response = await fetch(api('/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticket, codeVerifier }),
    });
    if (!response.ok) throw new RequestError(response.status);
    const { token, expiresIn } = (await response.json()) as { token: string; expiresIn: number };
    try {
      localStorage.setItem(
        tokenKey,
        JSON.stringify({ token, expiresAt: Date.now() + expiresIn * 1000 }),
      );
    } catch {
      // 저장하지 못하면 이 화면에서만 쓴다
    }
    return token;
  };

  return {
    /** 방문자라면 아무것도 묻지 않고 바로 묻는 창을 단다 */
    isWanted: () => {
      const { searchParams } = new URL(window.location.href);
      return searchParams.has(TICKET) || searchParams.get(START) === 'login' || Boolean(read());
    },
    /** rejected: 채팅 서버가 받아 주지 않은 토큰. 그것밖에 없으면 다시 로그인해야 한다 */
    getToken: async (rejected?: string) => {
      const ticket = takeParam(TICKET);
      const token = ticket && (await exchange(ticket));
      if (token) return token;
      if (takeParam(START) === 'login') {
        await start();
        return undefined;
      }
      const saved = read()?.token;
      if (!saved || saved !== rejected) return saved;
      forget();
      return undefined;
    },
    start,
    /** 서버에서도 지워, 어딘가 남은 토큰도 쓸 수 없게 한다 */
    logout: async () => {
      const token = read()?.token;
      forget();
      if (!token) return;
      const response = await fetch(api('/logout'), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      // 401이면 이미 쓸 수 없는 토큰이다
      if (!response.ok && response.status !== 401) throw new RequestError(response.status);
    },
  };
};

export type ManagerLogin = ReturnType<typeof createManagerLogin>;
