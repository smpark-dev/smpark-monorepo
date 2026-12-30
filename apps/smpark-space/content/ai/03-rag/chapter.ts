import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RAG_PAPER = {
  title: 'Lewis 외 — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
  url: 'https://arxiv.org/abs/2005.11401',
};
const CONTEXTUAL = {
  title: 'Anthropic — Introducing Contextual Retrieval',
  url: 'https://www.anthropic.com/engineering/contextual-retrieval',
};
const OPENAI_EMBED = {
  title: 'OpenAI 문서 — Embeddings',
  url: 'https://platform.openai.com/docs/guides/embeddings',
};
const GEMINI_EMBED = {
  title: 'Google Gemini 문서 — Embeddings',
  url: 'https://ai.google.dev/gemini-api/docs/embeddings',
};
const BM25 = { title: 'Wikipedia — Okapi BM25', url: 'https://en.wikipedia.org/wiki/Okapi_BM25' };

export const rag: Chapter = {
  slug: 'rag',
  order: 3,
  title: 'RAG — 책을 펴 놓고 답하게 하기',
  summary: '모델이 모르는 우리 회사 문서로 답하게 만드는 방법. 자르고, 찾고, 보고 답하기',
  importance: 'core',
  goals: [
    '"회사 문서로 답하는 챗봇을 어떻게 만드나요?"에 5단계로 답할 수 있습니다.',
    '뜻으로 찾는 검색과 단어로 찾는 검색을 왜 함께 쓰는지 설명할 수 있습니다.',
    '답이 틀렸을 때 찾기의 문제인지 읽기의 문제인지 나눠 볼 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '1장(LLM 기초)',
  Note,
  deep: {
    summary: '규정 여덟 줄을 실제로 찾아보며, 뜻으로 찾기가 되는 때와 틀리는 때를 잽니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-rag',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'RAG란 무엇이고 왜 쓰나요?',
      answer: `RAG는 검색 증강 생성이라는 뜻으로, 질문과 관련된 자료를 먼저 찾아 프롬프트에 함께 넣고 모델이 그 자료를 근거로 답하게 하는 방법입니다. 책을 보고 푸는 오픈북 시험과 비슷합니다.

LLM은 학습하지 않은 회사 내부 문서나 최신 정보를 모르고, 모르는 것도 그럴듯하게 지어낼 수 있습니다. RAG를 쓰면 모델을 다시 학습시키지 않고도 이런 지식으로 답하게 할 수 있고, 문서를 바꾸면 답도 바뀌며, 어떤 자료를 봤는지 출처를 보여 줄 수 있습니다.

다만 엉뚱한 자료를 찾으면 답도 틀리고, 맞는 자료를 보고도 잘못 읽을 수 있어서 환각이 완전히 사라지지는 않습니다.`,
      keywords: [
        '검색 + 생성',
        '모르는 지식 보충',
        '재학습 불필요',
        '출처 제시',
        '검색 품질에 좌우',
      ],
      followUps: ['rag-flow', 'rag-debug'],
      sources: [RAG_PAPER],
    },
    {
      id: 'what-embedding',
      level: 'basic',
      question: '임베딩이란 무엇인가요?',
      answer: `글의 뜻을 숫자 여러 개로 이루어진 목록, 즉 벡터로 바꾼 것입니다. 뜻이 비슷한 글은 벡터도 서로 가깝습니다.

그래서 "산 거 되돌려주고 싶어요"와 "환불 신청 절차"처럼 겹치는 단어가 없어도 뜻이 가깝다는 것을 알 수 있습니다. 검색할 때는 문서 조각의 임베딩을 미리 저장해 두고, 질문도 같은 모델로 임베딩해 가장 가까운 조각을 찾습니다.

임베딩 모델마다 숫자를 만드는 방식이 달라서, 모델을 바꾸면 저장해 둔 임베딩을 모두 다시 만들어야 합니다.`,
      keywords: [
        '뜻을 벡터로',
        '비슷한 뜻 = 가까운 벡터',
        '단어가 달라도 검색',
        '질문과 문서에 같은 모델',
      ],
      followUps: ['hybrid-search'],
      sources: [OPENAI_EMBED, GEMINI_EMBED],
    },
    {
      id: 'rag-flow',
      level: 'practical',
      frequent: true,
      question: '사내 문서로 답하는 챗봇을 만든다면 어떻게 구성하겠습니까?',
      answer: `미리 해 두는 일과 질문이 올 때 하는 일로 나눕니다.

미리 문서를 제목이나 문단 단위의 청크로 나누고, 임베딩으로 바꿔 문서 이름, 위치, 볼 수 있는 사람 같은 정보와 함께 저장합니다. 문서가 바뀌거나 지워지면 청크도 함께 갱신합니다.

질문이 오면 사용자가 볼 권한이 있는 청크 안에서 벡터 검색과 키워드 검색으로 관련 청크를 찾고, 필요하면 재정렬해 몇 개만 남깁니다. 그 청크와 질문을 프롬프트에 넣어, 자료 안에서만 답하고 없으면 없다고 말하고 출처를 적게 합니다.

질문별로 찾은 청크와 답을 기록하고, 평가 세트로 검색과 답변의 품질을 따로 확인합니다.`,
      keywords: [
        '청크 → 임베딩 → 저장',
        '권한 필터',
        '벡터 + 키워드 검색',
        '재정렬',
        '근거 안에서 답변·출처',
        '문서 갱신',
        '평가',
      ],
      followUps: ['rag-permission', 'rag-debug'],
      sources: [RAG_PAPER, CONTEXTUAL],
    },
    {
      id: 'hybrid-search',
      level: 'practical',
      question: '벡터 검색만 쓰지 않고 키워드 검색을 함께 쓰는 이유는?',
      answer: `두 검색이 잘하는 것이 다르기 때문입니다. 벡터 검색은 뜻이 비슷한 글을 찾아서 표현이 달라도 찾지만, 오류 코드나 제품 번호처럼 글자가 정확히 같아야 하는 경우에는 비슷한 다른 항목을 가져올 수 있습니다.

키워드 검색은 실제로 그 단어가 적힌 글을 찾아서 고유한 이름이나 번호에 강하지만, 같은 뜻을 다른 말로 쓰면 놓칩니다. 그래서 둘을 함께 실행해 결과를 합치고, 필요하면 재정렬로 질문에 가장 맞는 순서로 다시 고릅니다.`,
      keywords: [
        '벡터 = 뜻',
        '키워드 = 정확한 단어',
        '오류 코드·제품 번호',
        '결과 합치기',
        '재정렬',
      ],
      sources: [CONTEXTUAL, BM25],
    },
    {
      id: 'rag-debug',
      level: 'practical',
      frequent: true,
      question: 'RAG 챗봇의 답이 틀렸습니다. 어떻게 원인을 찾나요?',
      answer: `검색의 문제인지 생성의 문제인지부터 나눕니다. 그 질문에서 실제로 찾아온 청크를 보고, 답에 필요한 내용이 들어 있었는지 확인합니다.

필요한 청크가 없었다면 검색 문제입니다. 문서가 등록되어 있고 최신인지, 청크가 문장 중간에서 잘리지 않았는지 보고, 키워드 검색이나 재정렬을 더합니다.

청크는 맞는데 답이 틀렸다면 생성 문제입니다. 자료 안에서만 답하라는 지시를 분명히 하고, 관계없는 청크를 줄이거나, 모델을 바꿔 비교합니다. 고친 뒤에는 평가 세트 전체를 다시 돌려 다른 질문이 나빠지지 않았는지 확인합니다.`,
      keywords: [
        '검색 vs 생성 분리',
        '찾은 청크 확인',
        '최신 문서·자르는 방법',
        '프롬프트·청크 수',
        '평가 세트로 재확인',
      ],
      sources: [CONTEXTUAL],
    },
    {
      id: 'rag-permission',
      level: 'advanced',
      question: '사용자마다 볼 수 있는 문서가 다르면 RAG에서 어떻게 처리하나요?',
      answer: `검색 단계에서 막아야 합니다. 청크마다 원본 문서의 접근 권한 정보를 함께 저장하고, 검색할 때 지금 사용자가 볼 수 있는 청크만 대상으로 삼습니다.

모델에게 "권한 없는 내용은 말하지 마"라고 지시하는 것은 방어가 되지 않습니다. 내용이 이미 프롬프트에 들어간 뒤라, 모델이 실수하거나 사용자가 교묘하게 물으면 새어 나갈 수 있습니다. 권한은 모델이 아니라 코드가 판단해야 합니다.

원본 문서의 권한이 바뀌면 청크의 권한도 바로 바뀌어야 하고, 답변을 캐시한다면 권한이 다른 사용자에게 같은 답이 나가지 않게 나눠 저장합니다.`,
      keywords: [
        '검색 단계 필터',
        '청크에 권한 정보',
        '프롬프트 지시는 방어가 아님',
        '권한 변경 반영',
        '캐시 분리',
      ],
      sources: [
        {
          title: 'OWASP — LLM01 Prompt Injection',
          url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
        },
      ],
    },
  ],
};
