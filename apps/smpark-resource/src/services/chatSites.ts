import { ApiError } from '@errors/ApiError';

import type { ChatDirectory, RegisteredSite } from './chatDirectory';

// 서버 설정에 적어 둔 사이트(space). 인증 서버에 등록하지 않아도, 물어볼 수 없을 때도 쓸 수 있다
export type FixedSite = { clientId: string; origins: string[]; managers: string[] };
// 채팅을 붙인 사이트. 사이트 번호는 누구나 볼 수 있는 값이라, 비밀로 여기지 않는다
export type ChatSite = FixedSite & { version?: string };

// 등록을 바꾸면 이 안에 반영된다. 요청마다 묻지 않기 위해 기억해 둔다
export const REMEMBER_MS = 60_000;
// 인증 서버가 잠시 멈춰도 쓰던 채팅은 이어지게, 마지막으로 안 것을 이만큼 더 쓴다
export const STALE_MS = 10 * 60_000;
// 묻지 못했으면 요청마다 기다리게 하지 않고 이만큼 쉰 뒤에 다시 묻는다
export const RETRY_MS = 5_000;
const MAX_REMEMBERED = 1_000;
// 번호 끝에 앱 주인의 아이디가 붙어 있어 한글이나 점도 들어올 수 있다
const CLIENT_ID = /^[^\s/\\]{1,200}$/;

type Known = { site?: RegisteredSite; confirmedAt: number; askAgainAt: number };
type ChatSitesDeps = { fixed: FixedSite[]; directory: ChatDirectory; now?: () => number };

export type ChatSites = ReturnType<typeof createChatSites>;

/** 사이트 번호로 사이트를 찾고, 답하는 사람인지 확인한다 */
export const createChatSites = ({ fixed, directory, now = Date.now }: ChatSitesDeps) => {
  const known = new Map<string, Known>();
  const asking = new Map<string, Promise<void>>();

  const remember = (clientId: string, value: Known) => {
    known.delete(clientId);
    known.set(clientId, value);
    // 가장 오래전에 물은 것부터 잊는다
    if (known.size > MAX_REMEMBERED) known.delete(known.keys().next().value ?? '');
  };
  const ask = async (clientId: string) => {
    try {
      const site = await directory.findSite(clientId);
      remember(clientId, { site, confirmedAt: now(), askAgainAt: now() + REMEMBER_MS });
    } catch (error) {
      console.error('[resource] 채팅 사이트를 확인하지 못했습니다:', error);
      const { site, confirmedAt = -Infinity } = known.get(clientId) ?? {};
      remember(clientId, { site, confirmedAt, askAgainAt: now() + RETRY_MS });
    }
  };
  const registered = async (clientId: string) => {
    if (now() >= (known.get(clientId)?.askAgainAt ?? -Infinity)) {
      // 한꺼번에 온 요청은 한 번만 묻고 답을 나눠 쓴다
      const current = asking.get(clientId) ?? ask(clientId).finally(() => asking.delete(clientId));
      asking.set(clientId, current);
      await current;
    }
    const found = known.get(clientId);
    if (!found || now() - found.confirmedAt > STALE_MS) {
      throw new ApiError(503, 'temporarily_unavailable', 'Try again later');
    }
    return found.site;
  };

  const find = async (clientId: unknown): Promise<ChatSite | undefined> => {
    if (typeof clientId !== 'string' || !CLIENT_ID.test(clientId)) return undefined;
    const own = fixed.find((site) => site.clientId === clientId);
    const site = own
      ? await registered(clientId).catch(() => undefined)
      : await registered(clientId);
    if (!own && !site) return undefined;
    return {
      clientId,
      origins: [...(own?.origins ?? []), ...(site ? [site.origin] : [])],
      managers: own?.managers ?? [],
      version: site?.version,
    };
  };

  return {
    find,

    /** 인증 서버에 등록하지 않았어도 늘 답하는 사람 */
    fixedManagers: (clientId: string) =>
      fixed.find((site) => site.clientId === clientId)?.managers ?? [],

    /** 등록 정보가 이 버전인 사이트. 방금 등록을 바꿨으면 기억해 둔 것이 옛것이라 다시 묻는다 */
    async findVersion(clientId: string, version: string): Promise<ChatSite | undefined> {
      const remembered = await find(clientId);
      if (remembered?.version === version) return remembered;
      const old = known.get(clientId);
      if (old) known.set(clientId, { ...old, askAgainAt: -Infinity });
      const site = await find(clientId);
      return site?.version === version ? site : undefined;
    },

    async isManager(site: ChatSite, sub: string, accessToken: string): Promise<boolean> {
      if (site.managers.includes(sub)) return true;
      if (site.version === undefined) return false;
      try {
        return await directory.isManager(accessToken);
      } catch (error) {
        console.error('[resource] 답하는 사람인지 확인하지 못했습니다:', error);
        throw new ApiError(503, 'temporarily_unavailable', 'Try again later');
      }
    },

    /** 이미 확인한 사람이 지금도 답하는 사람인지. 그사이 등록이 바뀌었으면 다시 확인해야 한다 */
    stillManager: (site: ChatSite, sub: string, version?: string) =>
      site.managers.includes(sub) || (site.version !== undefined && site.version === version),
  };
};
