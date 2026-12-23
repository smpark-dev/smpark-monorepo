// 인증 서버에 등록된, 채팅을 쓰는 사이트
export type RegisteredSite = {
  clientId: string;
  origin: string;
  // 등록 정보를 저장할 때마다 바뀌는 값
  version: string;
};

export type ChatDirectory = {
  findSite(clientId: string): Promise<RegisteredSite | undefined>;
  isManager(accessToken: string): Promise<boolean>;
};

const TIMEOUT_MS = 3_000;
const NOT_FOUND = 404;

/**
 * 인증 서버에 묻는다. 앱을 등록하고 관리하는 곳이 인증 서버라, 그 DB를 직접 읽지 않는다.
 * baseUrl은 공개키(JWKS)를 받는 주소와 같은 서버다.
 */
export const createChatDirectory = (baseUrl: string): ChatDirectory => {
  const ask = (path: string, headers: Record<string, string> = {}) =>
    fetch(new URL(path, baseUrl), { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  const failed = (response: Response) =>
    new Error(`인증 서버가 채팅 등록 정보를 주지 않았습니다(${response.status})`);

  return {
    async findSite(clientId) {
      const response = await ask(`/oauth/chat/sites/${encodeURIComponent(clientId)}`);
      if (response.status === NOT_FOUND) return undefined;
      if (!response.ok) throw failed(response);
      const site = (await response.json()) as { origin: string; version: string };
      return { clientId, origin: site.origin, version: site.version };
    },
    async isManager(accessToken) {
      const response = await ask('/oauth/chat/manager', { Authorization: `Bearer ${accessToken}` });
      if (!response.ok) throw failed(response);
      return ((await response.json()) as { is_manager: boolean }).is_manager === true;
    },
  };
};
