import type { GlossaryEntry } from '@/entities/glossary';

export type Piece =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'strong'; pieces: Piece[] }
  | { kind: 'term'; text: string; entry: GlossaryEntry };

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * **굵게**, `코드`만 아는 작은 표기를 조각으로 나눈다. HTML로 넣지 않으므로 태그가 섞여 있어도 글자로 보인다.
 * 용어는 처음 나온 곳에만 풀이를 단다(seen에 적어 두고, 같은 답 안에서는 다시 달지 않는다).
 */
export const createTextParser = (terms: GlossaryEntry[]) => {
  const entries = new Map(terms.map((entry) => [entry.term, entry]));
  // 긴 이름부터 찾는다("OAuth"보다 "OAuth 2.0" 먼저)
  const names = [...entries.keys()].sort((a, b) => b.length - a.length).map(escape);
  // 다른 낱말의 일부가 아닐 때만(code가 code_verifier에서 걸리지 않게). 뒤에 붙는 한글은 조사라 괜찮다
  const termPattern =
    names.length > 0
      ? new RegExp(`(?<![A-Za-z0-9가-힣_-])(${names.join('|')})(?![A-Za-z0-9_-])`)
      : undefined;

  const parsePlain = (text: string, seen: Set<string>): Piece[] =>
    (termPattern ? text.split(termPattern) : [text])
      .filter((part) => part !== '')
      .map((part): Piece => {
        const entry = entries.get(part);
        if (!entry || seen.has(part)) return { kind: 'text', text: part };
        seen.add(part);
        return { kind: 'term', text: part, entry };
      });

  return (text: string, seen: Set<string>): Piece[] =>
    text.split(/(\*\*.+?\*\*|`[^`]+`)/).flatMap((part): Piece[] => {
      if (/^`[^`]+`$/.test(part)) return [{ kind: 'code', text: part.slice(1, -1) }];
      if (/^\*\*.+\*\*$/.test(part)) {
        // 굵은 글 안에 코드가 있을 수 있다
        const inner = part
          .slice(2, -2)
          .split(/(`[^`]+`)/)
          .flatMap((piece): Piece[] =>
            /^`[^`]+`$/.test(piece)
              ? [{ kind: 'code', text: piece.slice(1, -1) }]
              : parsePlain(piece, seen),
          );
        return [{ kind: 'strong', pieces: inner }];
      }
      return parsePlain(part, seen);
    });
};

export type TextParser = ReturnType<typeof createTextParser>;
