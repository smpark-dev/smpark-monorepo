import type { SavedRoom } from './types';

export type RoomStorage = {
  read: () => SavedRoom | undefined;
  write: (room: SavedRoom) => void;
  /** 다른 탭이 새 방으로 바꿔 놓았으면 그것은 지우지 않는다 */
  forget: (room: SavedRoom) => void;
};

const parse = (value: string | null): SavedRoom | undefined => {
  if (!value) return undefined;
  try {
    const { roomId, token } = JSON.parse(value) as Partial<SavedRoom>;
    return typeof roomId === 'string' && typeof token === 'string' ? { roomId, token } : undefined;
  } catch {
    return undefined;
  }
};

/**
 * 토큰을 브라우저에 두어 새로고침해도 대화를 이어 본다. 저장을 막아 둔 브라우저에서는 이 화면에서만 이어진다.
 * 로그인했으면 계정마다 따로 둔다. 같은 브라우저에서 계정을 바꿔도 앞 사람의 대화가 보이지 않는다
 */
export const createRoomStorage = (
  clientId: string,
  account?: string,
  getStorage: () => Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = () => localStorage,
): RoomStorage => {
  const visitorKey = `smpchat:${clientId}`;
  const key = account ? `${visitorKey}:${account}` : visitorKey;
  const read = () => {
    try {
      const storage = getStorage();
      const mine = parse(storage.getItem(key));
      if (mine || !account) return mine;
      // 로그인하기 전에 나누던 대화는 이 계정의 것으로 옮긴다. 남겨 두면 다음 사람에게도 보인다
      const before = parse(storage.getItem(visitorKey));
      if (before) {
        storage.setItem(key, JSON.stringify(before));
        storage.removeItem(visitorKey);
      }
      return before;
    } catch {
      return undefined;
    }
  };
  return {
    read,
    write: (room) => {
      try {
        getStorage().setItem(key, JSON.stringify(room));
      } catch {
        // 저장 공간이 막혀 있다. 이 화면이 닫힐 때까지는 메모리의 값으로 쓴다
      }
    },
    forget: (room) => {
      try {
        if (read()?.token === room.token) getStorage().removeItem(key);
      } catch {
        // 위와 같다
      }
    },
  };
};
