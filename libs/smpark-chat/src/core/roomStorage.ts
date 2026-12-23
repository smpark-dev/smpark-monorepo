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

/** 토큰을 브라우저에 두어 새로고침해도 대화를 이어 본다. 저장을 막아 둔 브라우저에서는 이 화면에서만 이어진다 */
export const createRoomStorage = (
  clientId: string,
  getStorage: () => Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = () => localStorage,
): RoomStorage => {
  const key = `smpchat:${clientId}`;
  const read = () => {
    try {
      return parse(getStorage().getItem(key));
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
