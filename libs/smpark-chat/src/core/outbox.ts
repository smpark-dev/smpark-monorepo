import { ANSWER_TIMEOUT_MS } from './request';

import type { ChatMessage, ChatSide, ErrorEvent } from './types';

export const MAX_TEXT_LENGTH = 1_000;

type OutboxOptions<Extra> = {
  isOnline: () => boolean;
  transmit: (message: ChatMessage & Extra) => void;
  /** 보냈는데 답이 없다. 다시 연결하면 같은 번호로 또 보낸다. 서버가 같은 번호를 한 번만 저장한다 */
  onSilence: () => void;
};

/** 아직 저장됐다는 답을 못 받은 내 글. 앞에서부터 하나씩 보내야 순서가 바뀌지 않는다 */
export const createOutbox = <Extra extends object>({
  isOnline,
  transmit,
  onSilence,
}: OutboxOptions<Extra>) => {
  type Item = ChatMessage & Extra;
  let items: Item[] = [];
  let inFlight: string | undefined;
  let answerTimer: ReturnType<typeof setTimeout> | undefined;
  let pauseTimer: ReturnType<typeof setTimeout> | undefined;

  const setStatus = (status: ChatMessage['status'], id?: string) => {
    items = items.map((item) => (!id || item.id === id ? { ...item, status } : item));
  };
  const answered = (id?: string) => {
    if (!id || id !== inFlight) return;
    clearTimeout(answerTimer);
    inFlight = undefined;
  };
  const flush = () => {
    if (!isOnline() || inFlight || pauseTimer) return;
    const next = items.find(({ status }) => status === 'sending');
    if (!next) return;
    inFlight = next.id;
    transmit(next);
    answerTimer = setTimeout(onSilence, ANSWER_TIMEOUT_MS);
  };

  return {
    list: () => items,
    flush,
    isSending: () => items.some(({ status }) => status === 'sending'),
    /** 보낼 수 없는 글이면 false */
    add: (from: ChatSide, text: string, extra: Extra): boolean => {
      const trimmed = text.trim();
      if (!trimmed || trimmed.length > MAX_TEXT_LENGTH) return false;
      const message: ChatMessage = {
        id: crypto.randomUUID(),
        from,
        text: trimmed,
        sentAt: new Date().toISOString(),
        status: 'sending',
      };
      items = [...items, { ...extra, ...message }];
      return true;
    },
    resend: (id: string) => setStatus('sending', id),
    failAll: () => setStatus('failed'),
    /** 저장된 글은 뺀다 */
    settle: (isSaved: (id: string) => boolean) => {
      if (inFlight && isSaved(inFlight)) answered(inFlight);
      items = items.filter(({ id }) => !isSaved(id));
    },
    /** 서버가 거절했다. 너무 빨리 보낸 것이면 서버가 말한 만큼 쉬었다가 다시 보낸다 */
    refuse: ({ id, error, retryAfter }: ErrorEvent) => {
      answered(id);
      if (error === 'too_many_requests' && retryAfter) {
        pauseTimer = setTimeout(() => {
          pauseTimer = undefined;
          flush();
        }, retryAfter * 1000);
        return;
      }
      if (id) setStatus('failed', id);
    },
    /** 연결이 없어졌다. 기다리던 답은 오지 않으니 다음 연결에서 다시 보낸다 */
    reset: () => {
      clearTimeout(answerTimer);
      clearTimeout(pauseTimer);
      pauseTimer = undefined;
      inFlight = undefined;
    },
  };
};
