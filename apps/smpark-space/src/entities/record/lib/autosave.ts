export type SaveStatus = 'idle' | 'saving' | 'saved' | 'failed';

interface IAutosaveOptions {
  save: (value: string) => Promise<void>;
  onStatus: (status: SaveStatus) => void;
  delay?: number;
}

/**
 * 입력을 멈추면 저장한다. 앞의 저장이 끝난 뒤에 다음 저장을 보내서,
 * 늦게 도착한 옛 글이 새 글을 덮어쓰지 않게 한다. 기다리는 동안 바뀐 글은 마지막 것만 보낸다.
 */
export const createAutosave = ({ save, onStatus, delay = 800 }: IAutosaveOptions) => {
  let pending: string | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false;

  const run = async () => {
    if (running) return;
    running = true;
    while (pending !== null) {
      const value = pending;
      pending = null;
      onStatus('saving');
      try {
        await save(value);
        if (pending === null) onStatus('saved');
      } catch {
        // 더 새로운 글이 없으면 남겨 두어, 다시 시도하거나 글을 고칠 때 함께 보낸다
        if (pending === null) {
          pending = value;
          onStatus('failed');
          break;
        }
      }
    }
    running = false;
  };

  // 기다리지 않고 지금 저장한다(칸을 벗어나거나 페이지를 떠날 때, 다시 시도할 때)
  const flush = () => {
    clearTimeout(timer);
    return run();
  };

  return {
    change: (value: string) => {
      pending = value;
      clearTimeout(timer);
      timer = setTimeout(run, delay);
    },
    flush,
  };
};
