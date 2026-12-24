import type { Chat } from './createChat';

// 다른 탭을 잠깐 보고 오는 것까지 끊지는 않는다
const HIDDEN_MS = 60_000;

/**
 * 화면을 보는 동안만 연결해 둔다. 가려 둔 탭이 연결을 차지하지 않게 하고,
 * 다시 보거나 인터넷이 돌아오면 기다리지 않고 바로 연결한다.
 */
export const watchPage = (chat: Pick<Chat, 'connect' | 'disconnect'>): (() => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const wake = () => {
    clearTimeout(timer);
    if (document.visibilityState === 'visible') chat.connect();
  };
  const rest = () => {
    // 보내는 중이면 조금 뒤에 다시 본다
    if (!chat.disconnect()) timer = setTimeout(rest, HIDDEN_MS);
  };
  const onVisibility = () => {
    clearTimeout(timer);
    if (document.visibilityState === 'visible') wake();
    else timer = setTimeout(rest, HIDDEN_MS);
  };

  wake();
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('online', wake);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('online', wake);
    chat.disconnect({ force: true });
  };
};
