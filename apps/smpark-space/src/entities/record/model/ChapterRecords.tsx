'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';

import { useRecords } from './useRecords';

import type { IChapterRef, RecordItem } from './types';

type ChapterRecords = ReturnType<typeof useRecords> & { at: IChapterRef };

const ChapterRecordsContext = createContext<ChapterRecords | null>(null);

interface IProviderProps extends IChapterRef {
  children: React.ReactNode;
}

// 한 장 안의 답·빈칸 결과·메모가 같은 기록을 함께 쓰게 한다
export const ChapterRecordsProvider = ({ topic, chapter, children }: IProviderProps) => {
  const at = useMemo(() => ({ topic, chapter }), [topic, chapter]);
  const records = useRecords(at);
  return <ChapterRecordsContext value={{ ...records, at }}>{children}</ChapterRecordsContext>;
};

export const useChapterRecords = () => {
  const context = useContext(ChapterRecordsContext);
  if (!context) throw new Error('ChapterRecordsProvider 안에서 써야 합니다');
  return context;
};

// 이 장의 기록 한 칸
export const useChapterRecord = (item: RecordItem) => {
  const { at, records, place, isError, save } = useChapterRecords();
  return {
    place,
    isError,
    value: records?.find((record) => record.item === item)?.value,
    save: useCallback((value: string) => save({ ...at, item, value }), [save, at, item]),
  };
};
