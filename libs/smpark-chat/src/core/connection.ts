import { ANSWER_TIMEOUT_MS, InvalidToken } from './request';

import type { Connection, ServerEvent } from './types';

const RETRY_BASE_MS = 1_000;
const RETRY_MAX_MS = 30_000;
// 서버가 정한 닫힘 번호: 한 사람의 연결이 너무 많다(탭을 여러 개 열었다)
const TOO_MANY_SOCKETS = 4429;

type ConnectionOptions = {
  /** 웹소켓 주소 */
  url: string;
  /** 없으면 연결하지 않는다 */
  getToken: () => string | undefined;
  /** 연결되면 놓친 것을 받는다. 다 받아야 online이 된다 */
  onReady: () => Promise<void>;
  onEvent: (event: ServerEvent) => void;
  onStatus: (status: Connection) => void;
  /** 연결이 없어졌다. 기다리던 답은 이제 오지 않는다 */
  onDown: () => void;
  onInvalidToken: () => void;
};

/** 웹소켓 하나를 열어 두고, 끊기면 다시 연결한다. 방문자와 관리자가 함께 쓴다 */
export const createConnection = ({
  url,
  getToken,
  onReady,
  onEvent,
  onStatus,
  onDown,
  onInvalidToken,
}: ConnectionOptions) => {
  let status: Connection = 'idle';
  let wanted = false;
  let socket: WebSocket | undefined;
  let answerTimer: ReturnType<typeof setTimeout> | undefined;
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let attempt = 0;

  const become = (next: Connection) => {
    status = next;
    onStatus(next);
  };
  const close = () => {
    clearTimeout(answerTimer);
    clearTimeout(retryTimer);
    const closing = socket;
    socket = undefined;
    closing?.close();
    onDown();
  };

  const retry = (code?: number) => {
    close();
    if (!wanted) {
      become('idle');
      return;
    }
    const ceiling =
      code === TOO_MANY_SOCKETS
        ? RETRY_MAX_MS
        : Math.min(RETRY_MAX_MS, RETRY_BASE_MS * 2 ** attempt);
    attempt += 1;
    // 서버가 다시 켜질 때 모두가 같은 순간에 몰려오지 않게 저마다 다르게 기다린다
    retryTimer = setTimeout(open, ceiling / 2 + (Math.random() * ceiling) / 2);
    become('waiting');
  };
  const refused = () => {
    close();
    become('idle');
    onInvalidToken();
  };
  const fail = (error: unknown) => {
    if (error instanceof InvalidToken) refused();
    else retry();
  };

  /** 연결이 준비된 뒤에 묻는다. 먼저 묻고 연결하면 그 사이에 온 글이 빠진다 */
  const catchUp = async (current: WebSocket) => {
    try {
      await onReady();
      if (socket !== current) return;
      clearTimeout(answerTimer);
      attempt = 0;
      become('online');
    } catch (error) {
      if (socket === current) fail(error);
    }
  };

  function open() {
    clearTimeout(retryTimer);
    const token = getToken();
    if (!wanted || !token || socket) return;
    const current = new WebSocket(url);
    socket = current;
    become('connecting');
    answerTimer = setTimeout(retry, ANSWER_TIMEOUT_MS);

    // 토큰은 주소가 아니라 첫 메시지로 보낸다. 주소는 서버 기록에 남는다
    current.onopen = () => current.send(JSON.stringify({ type: 'auth', token }));
    current.onmessage = ({ data }: MessageEvent<string>) => {
      if (socket !== current) return;
      const event = JSON.parse(data) as ServerEvent;
      if (event.type === 'ready') void catchUp(current);
      else if (event.type === 'error' && event.error === 'invalid_token') refused();
      else onEvent(event);
    };
    current.onclose = ({ code }) => {
      if (socket === current) retry(code);
    };
  }

  return {
    isOnline: () => status === 'online',
    /** 연결해 둔다. now면 기다리는 중이어도 바로 해 본다 */
    open: ({ now = false } = {}) => {
      wanted = true;
      if (now) attempt = 0;
      open();
    },
    close: () => {
      wanted = false;
      close();
      become('idle');
    },
    send: (message: object) => socket?.send(JSON.stringify(message)),
    /** 답이 없거나 어긋났다. 끊고 다시 연결해 처음부터 맞춘다 */
    retry: () => retry(),
    fail,
  };
};
