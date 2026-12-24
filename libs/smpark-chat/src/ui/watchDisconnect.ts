import type { Connection } from '../core/types';

// 잠깐 끊겼다 이어지는 것까지 알리면 글자가 깜빡인다
const NOTICE_DELAY_MS = 1_500;

const isDown = (connection: Connection) => connection === 'connecting' || connection === 'waiting';

/** 끊긴 채로 조금 지나면 알리고, 이어지면 바로 거둔다 */
export const watchDisconnect = (notify: (disconnected: boolean) => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const connect = (connection: Connection) => {
    if (isDown(connection)) {
      timer ??= setTimeout(() => notify(true), NOTICE_DELAY_MS);
      return;
    }
    stop();
    notify(false);
  };
  return { connect, stop };
};
