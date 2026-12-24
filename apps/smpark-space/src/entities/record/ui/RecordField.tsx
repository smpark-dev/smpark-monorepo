'use client';

import { useChapterRecord, useChapterRecords } from '../model/ChapterRecords';
import { useDraft } from '../model/useDraft';

import type { SaveStatus } from '../lib/autosave';
import type { RecordItem, RecordPlace } from '../model/types';

interface IRecordFieldProps {
  id: string;
  item: RecordItem;
  label: string;
  placeholder: string;
  rows: number;
  maxLength: number;
  // 쓰는 중인 글이 필요한 곳(AI 검증용 복사)에 알려 준다
  onChange?: (value: string) => void;
}

const PLACE_TEXT: Record<RecordPlace, string> = {
  device: '쓰면 이 브라우저에 저장돼요',
  account: '쓰면 내 계정에 저장돼요',
};
const STATUS_TEXT: Record<Exclude<SaveStatus, 'idle'>, string> = {
  saving: '저장하는 중…',
  saved: '저장했어요',
  failed: '저장하지 못했어요.',
};

const RETRY = 'ml-1 min-h-6 text-link underline underline-offset-4 hover:text-text';

// 쓰면 저절로 저장되는 글 칸
export const RecordField = ({
  id,
  item,
  label,
  placeholder,
  rows,
  maxLength,
  onChange,
}: IRecordFieldProps) => {
  const { refetch } = useChapterRecords();
  const { place, isError, value: saved = '', save } = useChapterRecord(item);
  const { value, change, flush, status } = useDraft(saved, save);
  const statusId = `${id}-status`;

  return (
    <>
      <div className='mt-4 flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-muted'>
        <label htmlFor={id}>{label}</label>
        <span id={statusId} aria-live='polite'>
          {isError && !place ? (
            <>
              저장한 글을 불러오지 못했어요.
              <button type='button' onClick={() => refetch()} className={RETRY}>
                다시 불러오기
              </button>
            </>
          ) : (
            <>
              {status === 'idle' ? place && PLACE_TEXT[place] : STATUS_TEXT[status]}
              {status === 'failed' && (
                <button type='button' onClick={flush} className={RETRY}>
                  다시 저장
                </button>
              )}
            </>
          )}
        </span>
      </div>
      <textarea
        id={id}
        rows={rows}
        value={value}
        maxLength={maxLength}
        aria-describedby={statusId}
        // 저장한 글을 불러오기 전에 쓰면 그 글을 덮어쓰게 된다
        readOnly={!place}
        onChange={(event) => {
          change(event.target.value);
          onChange?.(event.target.value);
        }}
        onBlur={flush}
        placeholder={placeholder}
        className='mt-2 w-full resize-y rounded-xl border border-border bg-bg/60 px-4 py-3 text-[15px] leading-7 text-text placeholder:text-muted/70'
      />
    </>
  );
};
