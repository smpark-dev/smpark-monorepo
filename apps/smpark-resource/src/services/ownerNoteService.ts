import { ApiError } from '@errors/ApiError';

import type {
  NoteBlock,
  NoteTerm,
  OwnerNotebook,
  OwnerNoteRepository,
} from '@repositories/ownerNoteRepository';

const MAX_ITEMS = 1_000;
const MAX_TEXT_LENGTH = 20_000;
const CHAPTER = /^[a-z0-9-]{1,80}\/[a-z0-9-]{1,80}$/;
const ID = /^[a-z0-9-]{1,100}$/;

const invalid = (message: string) => new ApiError(400, 'invalid_request', message);

// at은 어느 칸이 잘못됐는지 알려 줄 이름(예: notes[3].question)
type Parser<T> = (value: unknown, at: string) => T;

const text: Parser<string> = (value, at) => {
  if (typeof value !== 'string' || value.trim() === '') throw invalid(`${at} is required`);
  if (value.length > MAX_TEXT_LENGTH) throw invalid(`${at} is too long`);
  return value;
};

const matching =
  (pattern: RegExp): Parser<string> =>
  (value, at) => {
    if (typeof value !== 'string' || !pattern.test(value)) throw invalid(`${at} is invalid`);
    return value;
  };

const list =
  <T>(parse: Parser<T>): Parser<T[]> =>
  (value, at) => {
    if (!Array.isArray(value)) throw invalid(`${at} must be an array`);
    if (value.length > MAX_ITEMS) throw invalid(`${at} has too many items`);
    return value.map((item, index) => parse(item, `${at}[${index}]`));
  };

// 정해 둔 칸만 꺼낸다. 모르는 칸은 저장하지 않는다
const object =
  <T>(required: { [K in keyof T]-?: Parser<T[K]> }, optional: Array<keyof T> = []): Parser<T> =>
  (value, at) => {
    if (typeof value !== 'object' || value === null) throw invalid(`${at} must be an object`);
    const source = value as Record<keyof T, unknown>;
    const keys = (Object.keys(required) as Array<keyof T>).filter(
      (key) => !(optional.includes(key) && source[key] === undefined),
    );
    return Object.fromEntries(
      keys.map((key) => [key, required[key](source[key], `${at}.${String(key)}`)]),
    ) as T;
  };

const optionalText = text as Parser<string | undefined>;

const parseNotebook = object<OwnerNotebook>({
  tip: text,
  overview: object({
    boxes: list(object({ title: text, sub: text, items: list(text) })),
    steps: list(text),
  }),
  sections: list(object({ title: text, lead: text })),
  terms: list(
    object<NoteTerm>(
      {
        term: text,
        en: optionalText,
        reading: optionalText,
        plain: text,
        example: optionalText,
        chapter: matching(CHAPTER),
      },
      ['en', 'reading', 'example', 'chapter'],
    ),
  ),
  notes: list(
    object({
      id: matching(ID),
      section: text,
      chapters: list(matching(CHAPTER)),
      question: text,
      answer: list(
        object<NoteBlock>({ label: optionalText, question: optionalText, text }, [
          'label',
          'question',
        ]),
      ),
    }),
  ),
});

/**
 * 주인만 보는 면접 노트. 공부 기록과 다르게 보는 사람이 한 명(ownerSub)으로 정해져 있다.
 * ownerSub를 정하지 않으면 아무도 주인이 아니다.
 */
export const createOwnerNoteService = (notes: OwnerNoteRepository, ownerSub?: string) => {
  const isOwner = (sub: string) => Boolean(ownerSub) && sub === ownerSub;
  const assertOwner = (sub: string) => {
    if (!isOwner(sub)) throw new ApiError(403, 'insufficient_scope', 'Owner only');
  };

  return {
    assertOwner,

    /**
     * 주인이 아니면 오류 대신 빈 답을 준다. 장을 열 때마다 묻는 주소라 오류로 답하면 콘솔이 오류로 찬다.
     * account는 묻는 사람 자신의 smpark 아이디(토큰의 sub). 처음 주인을 정할 때 이 값을 설정에 넣는다.
     */
    async read(sub: string) {
      if (!isOwner(sub)) return { owner: false, account: sub, notebook: null };
      return { owner: true, account: sub, notebook: await notes.find(sub) };
    },

    // 파일 하나를 통째로 올려 바꾼다. 하나라도 잘못되면 아무것도 바꾸지 않는다
    async replace(sub: string, body: unknown): Promise<void> {
      assertOwner(sub);
      const notebook = parseNotebook(body, 'notebook');
      const titles = new Set(notebook.sections.map(({ title }) => title));
      const lost = notebook.notes.find(({ section }) => !titles.has(section));
      if (lost) throw invalid(`Unknown section: ${lost.section}`);
      if (new Set(notebook.notes.map(({ id }) => id)).size !== notebook.notes.length) {
        throw invalid('Duplicate note id');
      }
      await notes.replace(sub, notebook, new Date());
    },
  };
};

export type OwnerNoteService = ReturnType<typeof createOwnerNoteService>;
