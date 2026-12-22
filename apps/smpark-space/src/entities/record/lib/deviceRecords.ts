import type { IChapterRef, IStudyRecord } from '../model/types';

const KEY = 'study-records';

type RecordStorage = Pick<Storage, 'getItem' | 'setItem'>;

const isRecord = (value: unknown): value is IStudyRecord =>
  typeof value === 'object' &&
  value !== null &&
  ['topic', 'chapter', 'item', 'value'].every(
    (key) => typeof (value as Record<string, unknown>)[key] === 'string',
  );

export const isSame = (a: Omit<IStudyRecord, 'value'>, b: Omit<IStudyRecord, 'value'>) =>
  a.topic === b.topic && a.chapter === b.chapter && a.item === b.item;

// 이 브라우저(localStorage)에 두는 기록. 로그인하지 않아도 쓸 수 있지만 다른 기기에서는 보이지 않는다.
export const listDeviceRecords = (
  chapter?: IChapterRef,
  storage: RecordStorage = window.localStorage,
): IStudyRecord[] => {
  try {
    const saved: unknown = JSON.parse(storage.getItem(KEY) ?? '[]');
    const records = Array.isArray(saved) ? saved.filter(isRecord) : [];
    return chapter
      ? records.filter(
          (record) => record.topic === chapter.topic && record.chapter === chapter.chapter,
        )
      : records;
  } catch {
    // 저장소를 막아 둔 브라우저이거나 내용이 깨졌으면 기록이 없는 것으로 본다
    return [];
  }
};

// 빈 글을 저장하면 지운다. 저장소가 막혔거나 가득 찼으면 던진다(화면에서 저장 실패로 알린다)
export const saveDeviceRecord = (
  record: IStudyRecord,
  storage: RecordStorage = window.localStorage,
) => {
  const others = listDeviceRecords(undefined, storage).filter((saved) => !isSame(saved, record));
  const next = record.value.trim() === '' ? others : [...others, record];
  storage.setItem(KEY, JSON.stringify(next));
};
