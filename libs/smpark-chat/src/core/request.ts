import type { SavedMessage } from './types';

// 연결하거나 물은 뒤 이만큼 답이 없으면 끊긴 것으로 본다(브라우저는 죽은 연결을 바로 알려 주지 않는다)
export const ANSWER_TIMEOUT_MS = 10_000;

export class InvalidToken extends Error {}
export class RequestError extends Error {
  constructor(readonly status: number) {
    super(`chat ${status}`);
  }
}

export type History = {
  messages: SavedMessage[];
  visitorReadSeq: number;
  managerReadSeq: number;
  // 방문자가 자기 방을 물었을 때만 온다
  email?: string;
  accountMail?: boolean;
};

/** 채팅 서버에 토큰을 붙여 묻는다 */
export const createRequest =
  (base: string, getToken: () => string | undefined) =>
  async (path: string, body?: object): Promise<Response> => {
    const response = await fetch(`${base}${path}`, {
      ...(body && { method: 'POST', body: JSON.stringify(body) }),
      headers: {
        Authorization: `Bearer ${getToken() ?? ''}`,
        ...(body && { 'Content-Type': 'application/json' }),
      },
      signal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
    });
    if (response.status === 401) throw new InvalidToken();
    if (!response.ok) throw new RequestError(response.status);
    return response;
  };

export const trimSlash = (url: string) => url.replace(/\/+$/, '');
