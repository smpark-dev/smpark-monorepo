import type { SavedMessage } from './types';

type Frame = { type: string; [key: string]: unknown };

export const message = (seq: number, from: 'visitor' | 'manager' = 'manager'): SavedMessage => ({
  id: `m${seq}`,
  seq,
  from,
  text: `글 ${seq}`,
  sentAt: '2026-01-01T00:00:00.000Z',
});

// 서버와 같은 약속으로 답하는 가짜 서버
export class FakeSocket {
  static all: FakeSocket[] = [];
  static get last() {
    return FakeSocket.all[FakeSocket.all.length - 1];
  }

  onopen?: () => void;
  onmessage?: (event: { data: string }) => void;
  onclose?: (event: { code: number }) => void;
  frames: Frame[] = [];
  closed = false;

  constructor(readonly url: string) {
    FakeSocket.all.push(this);
  }

  send(data: string) {
    this.frames.push(JSON.parse(data) as Frame);
  }

  close() {
    this.closed = true;
  }

  emit(event: Frame) {
    this.onmessage?.({ data: JSON.stringify(event) });
  }

  sent() {
    return this.frames.filter(({ type }) => type === 'send');
  }
}

export const flushPromises = async () => {
  for (let i = 0; i < 20; i += 1) await Promise.resolve();
};

export const json = (body: unknown, status = 200) =>
  ({ ok: status < 400, status, json: () => Promise.resolve(body) }) as Response;
