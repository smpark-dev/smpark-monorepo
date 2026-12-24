import type { History } from './request';
import type { ChatMessage, SavedMessage } from './types';

/** 저장된 글을 순번대로 모으고, 빠진 곳 없이 이어 받는다 */
export const createTimeline = (load: (query: string) => Promise<History>) => {
  const saved = new Map<string, SavedMessage>();
  // 여기까지는 빠짐없이 받았다. 다시 연결하면 이 다음부터 묻는다
  let syncedSeq: number | undefined;
  let noOlder = false;
  let loadingOlder = false;
  // 비우면 바뀐다. 비우기 전에 물은 것이 늦게 와도 섞이지 않게 한다
  let generation = 0;

  const list = () => [...saved.values()].sort((a, b) => a.seq - b.seq);
  const latest = () => Math.max(0, ...[...saved.values()].map(({ seq }) => seq));
  const add = (messages: SavedMessage[]) => {
    messages.forEach((message) => saved.set(message.id, message));
  };

  return {
    list,
    latest,
    add,
    has: (id: string) => saved.has(id),
    toMessages: () => list().map((message): ChatMessage => ({ ...message, status: 'sent' })),
    hasOlder: () => !noOlder && saved.size > 0 && list()[0].seq > 1,

    /** 놓친 글을 끝까지 받는다. 그사이 비워졌으면 아무것도 돌려주지 않는다 */
    catchUp: async (): Promise<History | undefined> => {
      const started = generation;
      let found: History;
      do {
        found = await load(syncedSeq === undefined ? '' : `?after=${syncedSeq}`);
        if (generation !== started) return undefined;
        add(found.messages);
        const first = syncedSeq === undefined;
        syncedSeq = found.messages.at(-1)?.seq ?? syncedSeq ?? 0;
        // 처음에는 최근 것만 받는다. 앞의 것은 위로 올릴 때 받는다
        if (first) break;
      } while (found.messages.length > 0);
      return found;
    },
    /** 놓친 글을 다 받은 뒤로는 새 글이 빠짐없이 이어진다. 받는 중에는 부르면 안 된다 */
    markSynced: () => {
      if (syncedSeq !== undefined) syncedSeq = latest();
    },
    loadOlder: async (): Promise<boolean> => {
      if (loadingOlder) return false;
      const started = generation;
      loadingOlder = true;
      try {
        const { messages } = await load(`?before=${list()[0]?.seq ?? 0}`);
        if (generation !== started) return false;
        noOlder = messages.length === 0;
        add(messages);
        return true;
      } catch {
        // 다시 위로 올리면 또 묻는다
        return false;
      } finally {
        if (generation === started) loadingOlder = false;
      }
    },
    clear: () => {
      generation += 1;
      saved.clear();
      syncedSeq = undefined;
      noOlder = false;
      loadingOlder = false;
    },
  };
};
