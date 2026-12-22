import { createAutosave } from './autosave';

import type { SaveStatus } from './autosave';

describe('쓰면 저절로 저장', () => {
  const statuses: SaveStatus[] = [];
  const onStatus = (status: SaveStatus) => statuses.push(status);

  beforeEach(() => {
    statuses.length = 0;
    jest.useFakeTimers();
  });
  afterEach(() => jest.useRealTimers());

  it('입력을 멈춘 뒤 마지막 글만 한 번 보낸다', async () => {
    const save = jest.fn().mockResolvedValue(undefined);
    const { change } = createAutosave({ save, onStatus });

    change('가');
    await jest.advanceTimersByTimeAsync(500);
    change('가나');
    await jest.advanceTimersByTimeAsync(799);
    expect(save).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);

    expect(save.mock.calls).toEqual([['가나']]);
    expect(statuses).toEqual(['saving', 'saved']);
  });

  it('칸을 벗어나면 기다리지 않고 보내고, 바뀐 것이 없으면 보내지 않는다', async () => {
    const save = jest.fn().mockResolvedValue(undefined);
    const { change, flush } = createAutosave({ save, onStatus });

    change('답');
    await flush();
    await flush();
    await jest.advanceTimersByTimeAsync(1000);

    expect(save).toHaveBeenCalledTimes(1);
  });

  it('앞의 저장이 끝난 뒤에 다음 글을 보낸다', async () => {
    const waiting: (() => void)[] = [];
    const save = jest.fn(() => new Promise<void>((resolve) => waiting.push(resolve)));
    const { change, flush } = createAutosave({ save, onStatus });

    change('옛 글');
    flush();
    change('새 글');
    flush();
    expect(save.mock.calls).toEqual([['옛 글']]);

    waiting[0]();
    await jest.advanceTimersByTimeAsync(0);
    expect(save.mock.calls).toEqual([['옛 글'], ['새 글']]);
  });

  it('실패하면 글을 버리지 않고, 다시 시도하면 보낸다', async () => {
    const save = jest.fn().mockRejectedValueOnce(new Error('끊김')).mockResolvedValue(undefined);
    const { change, flush } = createAutosave({ save, onStatus });

    change('답');
    await flush();
    expect(statuses).toEqual(['saving', 'failed']);

    await flush();
    expect(save).toHaveBeenLastCalledWith('답');
    expect(statuses.at(-1)).toBe('saved');
  });
});
