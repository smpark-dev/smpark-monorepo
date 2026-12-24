'use client';

import { useMemo, useRef, useState } from 'react';

import { createTextParser, NoteCard, UploadNotes, useProjectNotes } from '@/features/project-notes';

import { Overview } from './Overview';

import type { INotebook } from '@/features/project-notes';

const TEXT = 'leading-7 text-muted break-keep';

interface INotebookViewProps {
  notebook: INotebook;
  chapterTitles: Record<string, string>;
}

const NotebookView = ({ notebook, chapterTitles }: INotebookViewProps) => {
  const parse = useMemo(() => createTextParser(notebook.terms), [notebook]);
  const listRef = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);

  // 하나씩 여닫은 것과 섞여도 되게, 상태로 묶지 않고 화면에 있는 것을 한꺼번에 바꾼다
  const toggleAll = () => {
    listRef.current?.querySelectorAll('details').forEach((details) => {
      details.open = !allOpen;
    });
    setAllOpen(!allOpen);
  };

  return (
    <>
      <p className={TEXT}>질문을 보고 먼저 소리 내어 답해 본 뒤 펼쳐 보세요. 나에게만 보입니다.</p>
      <Overview {...notebook.overview} />
      <p className='mt-4 rounded-xl border-l-4 border-primary bg-primary/10 px-4 py-3 text-[15px] leading-7 break-keep'>
        {notebook.tip}
      </p>
      <div className='mt-8 flex flex-wrap items-center gap-2'>
        <nav aria-label='질문 분야' className='flex flex-1 flex-wrap gap-2'>
          {notebook.sections.map((section, index) => (
            <a
              key={section.title}
              href={`#section-${index}`}
              className='inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-4 text-[15px] hover:border-primary'
            >
              {section.title}
              <span className='text-[13px] text-muted'>
                {notebook.notes.filter((note) => note.section === section.title).length}
              </span>
            </a>
          ))}
        </nav>
        <button
          type='button'
          onClick={toggleAll}
          className='inline-flex min-h-11 items-center rounded-full border border-primary bg-primary/15 px-5 text-[15px] hover:bg-primary/25'
        >
          {allOpen ? '모두 접기' : '모두 펼치기'}
        </button>
      </div>
      <div ref={listRef}>
        {notebook.sections.map((section, index) => (
          <section key={section.title} aria-labelledby={`section-${index}`} className='mt-12'>
            <h2 id={`section-${index}`} className='scroll-mt-24 text-2xl font-bold'>
              {section.title}
            </h2>
            <p className={`mb-4 mt-1 ${TEXT}`}>{section.lead}</p>
            <div className='flex flex-col gap-3'>
              {notebook.notes
                .filter((note) => note.section === section.title)
                .map((note) => (
                  <NoteCard key={note.id} note={note} parse={parse} chapterTitles={chapterTitles} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

export const ProjectNotes = ({ chapterTitles }: Pick<INotebookViewProps, 'chapterTitles'>) => {
  const { data, isError, isSmpark, isChecking, refetch } = useProjectNotes();

  if (!isChecking && !isSmpark) {
    return <p className={TEXT}>smpark 계정으로 로그인한 주인만 볼 수 있어요.</p>;
  }
  if (isError) {
    return (
      <p role='alert' className={TEXT}>
        노트를 불러오지 못했어요.{' '}
        <button
          type='button'
          onClick={() => refetch()}
          className='text-link underline underline-offset-4 hover:text-text'
        >
          다시 불러오기
        </button>
      </p>
    );
  }
  if (!data) return <p className={TEXT}>불러오는 중…</p>;
  if (!data.owner) {
    return (
      <>
        <p className={TEXT}>이 노트의 주인만 볼 수 있어요.</p>
        <p className='mt-2 text-sm text-muted'>
          로그인한 내 smpark 아이디: <code className='font-inconsolata'>{data.account}</code>
        </p>
      </>
    );
  }
  return (
    <>
      {data.notebook ? (
        <NotebookView notebook={data.notebook} chapterTitles={chapterTitles} />
      ) : (
        <p className={TEXT}>아직 노트가 없어요. 아래에서 노트 파일을 올려 주세요.</p>
      )}
      <UploadNotes />
    </>
  );
};
