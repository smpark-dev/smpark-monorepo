'use client';

import { useEffect, useMemo, useState } from 'react';

import { createAutosave } from '../lib/autosave';

import type { SaveStatus } from '../lib/autosave';

// 쓰는 중인 글. 멈추면 저장하고, 칸을 벗어나거나 페이지를 떠날 때는 바로 저장한다.
export const useDraft = (saved: string, save: (value: string) => Promise<void>) => {
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<SaveStatus>('idle');
  const autosave = useMemo(() => createAutosave({ save, onStatus: setStatus }), [save]);

  useEffect(() => {
    // 휴대폰에서는 닫힘 신호(pagehide) 없이 화면만 가려진 채 끝날 수 있어 둘 다 듣는다
    const flush = () => {
      autosave.flush();
    };
    const flushWhenHidden = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', flushWhenHidden);
    return () => {
      flush();
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', flushWhenHidden);
    };
  }, [autosave]);

  return {
    value: draft ?? saved,
    change: (value: string) => {
      setDraft(value);
      autosave.change(value);
    },
    flush: autosave.flush,
    status,
  };
};
