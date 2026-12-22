'use client';

import { useChapterRecords } from '@/entities/record';

import { MoveRecords } from './MoveRecords';

// 이 장에서 쓴 기록만 옮긴다
export const MoveChapterRecords = () => {
  const { at, ...account } = useChapterRecords();
  return <MoveRecords account={account} chapter={at} />;
};
