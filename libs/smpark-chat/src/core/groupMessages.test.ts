import { dayLabel, groupMessages } from './groupMessages';

import type { ChatMessage } from '../core';

const now = new Date(2026, 0, 3, 14, 30);
const at = (day: number, hour: number, minute: number) =>
  new Date(2026, 0, day, hour, minute).toISOString();
const message = (sentAt: string, from: ChatMessage['from'] = 'visitor'): ChatMessage => ({
  id: sentAt + from,
  from,
  text: '글',
  sentAt,
  status: 'sent',
});

it('오늘과 어제는 말로, 그 앞은 날짜로 적는다', () => {
  expect(dayLabel(new Date(2026, 0, 3, 0, 0), now)).toBe('오늘');
  expect(dayLabel(new Date(2026, 0, 2, 23, 59), now)).toBe('어제');
  expect(dayLabel(new Date(2025, 11, 25), now)).toBe('12월 25일');
});

it('같은 사람이 같은 분에 쓴 글은 마지막에만 시각을 보인다', () => {
  const rows = groupMessages(
    [
      message(at(2, 14, 0)),
      message(at(3, 14, 0)),
      { ...message(at(3, 14, 0)), id: 'b' },
      message(at(3, 14, 0), 'manager'),
      message(at(3, 14, 1), 'manager'),
    ],
    now,
  );
  expect(rows.map(({ day }) => day)).toEqual(['어제', '오늘', undefined, undefined, undefined]);
  expect(rows.map(({ last }) => last)).toEqual([true, false, true, true, true]);
});
