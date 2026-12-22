import 'server-only';

import { TermButton } from '@/entities/glossary';
import { glossary } from '@content/glossary';

// 본문 속 용어. <Term id="resolver">리졸버</Term> 처럼 쓰고, 풀이는 content/glossary.ts에 한 번만 적는다.
// 사전은 서버에서 찾아 이 용어의 풀이만 넘긴다. 브라우저에서 찾으면 사전 전체를 내려보내야 한다.
export const Term = ({ id, children }: { id: string; children: React.ReactNode }) => {
  const entry = glossary[id];
  // 사전에 없는 id면 그냥 글자로 둔다(콘텐츠 테스트가 미리 잡는다)
  return entry ? <TermButton entry={entry}>{children}</TermButton> : <>{children}</>;
};
