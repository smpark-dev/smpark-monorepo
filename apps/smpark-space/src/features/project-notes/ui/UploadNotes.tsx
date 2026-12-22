'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { replaceProjectNotes } from '../api/projectNotes';

// 노트 파일(JSON)을 통째로 바꿔 올린다
export const UploadNotes = () => {
  const client = useQueryClient();
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle');

  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setStatus('saving');
    try {
      await replaceProjectNotes(await file.text());
      await client.invalidateQueries({ queryKey: ['project-notes'] });
      setStatus('saved');
    } catch {
      setStatus('failed');
    }
    // 같은 파일을 고쳐 다시 골라도 알아채게 비운다
    input.value = '';
  };

  return (
    <div className='mt-10 rounded-2xl border border-dashed border-border p-5'>
      <label htmlFor='notes-file' className='font-bold'>
        노트 파일 올리기
      </label>
      <p className='mb-3 mt-1 text-[15px] leading-7 text-muted break-keep'>
        올린 파일이 지금 노트를 통째로 대신합니다.
      </p>
      <input
        id='notes-file'
        type='file'
        accept='application/json,.json'
        disabled={status === 'saving'}
        onChange={upload}
        className='block w-full text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-solid file:border-primary file:bg-primary/15 file:px-5 file:text-[15px] file:text-text'
      />
      <p role='status' className='mt-2 min-h-7 text-[15px] leading-7'>
        {status === 'saving' && '올리는 중…'}
        {status === 'saved' && '바꿨어요.'}
        {status === 'failed' && '올리지 못했어요. 파일을 확인해 주세요. 지금 노트는 그대로입니다.'}
      </p>
    </div>
  );
};
