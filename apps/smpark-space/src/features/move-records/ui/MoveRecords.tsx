'use client';

import { useState } from 'react';

import { isSame, listDeviceRecords, saveDeviceRecord } from '@/entities/record';

import type { IChapterRef, useRecords } from '@/entities/record';

interface IMoveRecordsProps {
  // 계정의 기록을 불러온 훅의 결과
  account: Pick<ReturnType<typeof useRecords>, 'place' | 'records' | 'save'>;
  // 이 장의 기록만 옮길 때 적는다
  chapter?: IChapterRef;
}

// 로그인하기 전에 이 브라우저에 쓴 기록을 계정으로 옮긴다.
// 여러 사람이 쓰는 컴퓨터일 수 있어 저절로 옮기지 않고, 계정에 이미 있는 칸은 건드리지 않는다.
export const MoveRecords = ({ account, chapter }: IMoveRecordsProps) => {
  const { place, records, save } = account;
  const [status, setStatus] = useState<'idle' | 'moving' | 'failed'>('idle');

  if (place !== 'account') return null;
  const movable = listDeviceRecords(chapter).filter(
    (mine) => !records?.some((saved) => isSame(saved, mine)),
  );
  if (movable.length === 0) return null;

  const move = async () => {
    setStatus('moving');
    try {
      for (const record of movable) {
        // 계정에 저장된 것을 확인한 다음에 기기에서 지운다
        await save(record);
        saveDeviceRecord({ ...record, value: '' });
      }
      setStatus('idle');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className='my-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-2 px-5 py-4'>
      <p aria-live='polite' className='text-[15px] leading-7 text-body break-keep'>
        {status === 'failed'
          ? `${movable.length}개를 옮기지 못했어요. 잠시 뒤 다시 눌러 주세요.`
          : `로그인하기 전에 이 브라우저에 쓴 기록이 ${movable.length}개 있어요.`}
      </p>
      <button
        type='button'
        disabled={status === 'moving'}
        onClick={move}
        className='inline-flex min-h-11 items-center rounded-full border border-primary bg-primary/15 px-5 text-[15px] hover:bg-primary/25 disabled:opacity-60'
      >
        {status === 'moving' ? '옮기는 중…' : '내 계정으로 옮기기'}
      </button>
    </div>
  );
};
