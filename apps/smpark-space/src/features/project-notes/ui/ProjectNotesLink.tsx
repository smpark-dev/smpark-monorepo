'use client';

import Link from 'next/link';

import { useProjectNotes } from '../model/useProjectNotes';

// "내 기록"에서 면접 노트로 가는 길. 주인에게만 보인다
export const ProjectNotesLink = () => {
  const { data } = useProjectNotes();
  if (!data?.owner) return null;

  return (
    <Link
      href='/my/project'
      className='mb-8 block rounded-2xl border border-primary/50 bg-primary/10 p-5 hover:border-primary'
    >
      <span className='text-lg font-bold'>내 프로젝트 면접 노트</span>
      <span className='mt-1 block text-[15px] leading-7 text-body break-keep'>
        {data.notebook ? `질문 ${data.notebook.notes.length}개. ` : '아직 비어 있어요. '}
        나에게만 보입니다.
      </span>
    </Link>
  );
};
