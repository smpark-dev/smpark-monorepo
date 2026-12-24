import type { ChatMessage, ChatSide, VisitorLogin } from '@repositories/chatRepository';

export type ChatEvent =
  | { type: 'message'; roomId: string; message: ChatMessage }
  | { type: 'read'; roomId: string; side: ChatSide; seq: number }
  // 관리자에게만 보낸다
  | { type: 'login'; roomId: string; login: VisitorLogin };

type Listener = (event: ChatEvent) => void;

/**
 * 지금 연결된 사람에게 새 소식을 나눠 준다. 저장은 하지 않고, 웹소켓인지도 모른다.
 * 여기서 놓친 것은 다시 연결한 쪽이 "마지막 순번 다음"을 물어 DB에서 받아 간다.
 * 서버가 한 대라 메모리로 충분하다. 여러 대가 되면 Redis Pub/Sub으로 서버끼리 이어야 한다.
 */
export const createChatHub = () => {
  const channels = new Map<string, Set<Listener>>();
  const closers = new Set<() => void>();
  let closed = false;

  return {
    count: (channel: string) => channels.get(channel)?.size ?? 0,
    isClosed: () => closed,
    subscribe(channel: string, listener: Listener): () => void {
      const listeners = channels.get(channel) ?? new Set<Listener>();
      channels.set(channel, listeners.add(listener));
      return () => {
        listeners.delete(listener);
        // 떠난 방의 빈 칸을 남기지 않는다
        if (listeners.size === 0 && channels.get(channel) === listeners) channels.delete(channel);
      };
    },
    publish(channel: string, event: ChatEvent): void {
      [...(channels.get(channel) ?? [])].forEach((listener) => listener(event));
    },
    /** 서버가 꺼질 때 할 일을 등록한다 */
    watchShutdown(close: () => void): () => void {
      closers.add(close);
      return () => {
        closers.delete(close);
      };
    },
    /** 서버를 끌 때 부른다. 열린 연결을 그냥 두면 서버가 끝나기를 끝없이 기다린다 */
    closeAll(): void {
      closed = true;
      [...closers].forEach((close) => close());
    },
  };
};

export type ChatHub = ReturnType<typeof createChatHub>;
// 방문자는 자기 방, 관리자는 자기 사이트의 소식만 듣는다
export const roomChannel = (roomId: string) => `room:${roomId}`;
export const siteChannel = (clientId: string) => `site:${clientId}`;
