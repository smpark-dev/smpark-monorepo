import type { ChatMessage } from './types';

export type MessageRow = {
  message: ChatMessage;
  // 날짜가 바뀐 첫 글에만 있다
  day?: string;
  time: string;
  // 같은 사람이 같은 분에 이어서 쓴 글의 마지막. 시각과 읽음 표시는 여기에만 둔다
  last: boolean;
};

export const timeOf = (date: Date) =>
  date.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });

export const dayLabel = (date: Date, now: Date) => {
  const start = (value: Date) =>
    new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
  const days = Math.round((start(now) - start(date)) / 86_400_000);
  if (days <= 0) return '오늘';
  if (days === 1) return '어제';
  return date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
};

export const groupMessages = (messages: readonly ChatMessage[], now: Date): MessageRow[] => {
  const rows = messages.map((message) => {
    const date = new Date(message.sentAt);
    return { message, day: dayLabel(date, now), time: timeOf(date) };
  });
  return rows.map((row, index) => {
    const previous = rows[index - 1];
    const next = rows[index + 1];
    return {
      ...row,
      day: previous?.day === row.day ? undefined : row.day,
      last:
        !next ||
        next.message.from !== row.message.from ||
        next.day !== row.day ||
        next.time !== row.time ||
        row.message.status !== 'sent',
    };
  });
};
