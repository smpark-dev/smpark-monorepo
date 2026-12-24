'use client';

import Link from 'next/link';
import { useMemo } from 'react';

import { Eyebrow } from '@/shared/ui';

import { createTextParser } from '../lib/parseText';
import { useProjectNotes } from '../model/useProjectNotes';

import { NoteCard } from './NoteCard';

// 이 장과 이어진 내 프로젝트 질문. 주인에게만, 이어진 질문이 있을 때만 보인다
export const ChapterProjectNotes = ({ topic, chapter }: { topic: string; chapter: string }) => {
  const notebook = useProjectNotes().data?.notebook;
  const parse = useMemo(() => createTextParser(notebook?.terms ?? []), [notebook]);
  const notes = notebook?.notes.filter((note) => note.chapters.includes(`${topic}/${chapter}`));
  if (!notes?.length) return null;

  return (
    <section aria-labelledby='project-title' className='mt-16'>
      <Eyebrow>my project</Eyebrow>
      <h2 id='project-title' className='scroll-mt-24 mt-2 mb-2 text-[26px] font-bold'>
        내 프로젝트에서는
      </h2>
      <p className='mb-6 leading-7 text-muted break-keep'>
        나에게만 보입니다.{' '}
        <Link href='/my/project' className='text-link underline underline-offset-4 hover:text-text'>
          모두 보기
        </Link>
      </p>
      <div className='flex flex-col gap-3'>
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} parse={parse} />
        ))}
      </div>
    </section>
  );
};
