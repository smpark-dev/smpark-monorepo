import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const HF_COURSE = {
  title: 'Hugging Face — LLM Course',
  url: 'https://huggingface.co/learn/llm-course/chapter1/1',
};
const HF_TOKENIZER = {
  title: 'Hugging Face — Summary of the tokenizers',
  url: 'https://huggingface.co/docs/transformers/main/en/tokenizer_summary',
};
const ATTENTION = {
  title: 'Vaswani 외 — Attention Is All You Need(Transformer)',
  url: 'https://arxiv.org/abs/1706.03762',
};
const CLAUDE_CONTEXT = {
  title: 'Claude 문서 — Context windows',
  url: 'https://docs.claude.com/en/docs/build-with-claude/context-windows',
};
const RAG_PAPER = {
  title: 'Lewis 외 — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
  url: 'https://arxiv.org/abs/2005.11401',
};

export const llmBasics: Chapter = {
  slug: 'llm-basics',
  order: 1,
  title: 'LLM 기초 — 문장 이어 쓰기 선수',
  summary:
    '토큰, 다음 토큰 예측과 그래서 생기는 성질(답의 변화, 환각, 지식 기준일), 컨텍스트 창, LLM을 쓸 때와 안 쓸 때, 프롬프트·RAG·미세 조정',
  importance: 'core',
  goals: [
    'LLM이 답을 만드는 방식을 토큰과 다음 토큰 예측으로 설명할 수 있습니다.',
    '환각이 생기는 이유와 줄이는 방법을 말할 수 있습니다.',
    '컨텍스트 창과 대화 기록 관리, 비용의 관계를 설명할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '없음(AI를 처음 공부해도 읽을 수 있습니다)',
  Note,
  deep: {
    summary: '작은 언어 모델의 확률표를 꺼내, 답을 고르고 지어내는 순간을 들여다봅니다.',
    minutes: 14,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'how-llm-works',
      level: 'basic',
      frequent: true,
      question: 'LLM은 어떻게 답을 만들어 내나요?',
      answer: `LLM은 대량의 텍스트로 학습한 모델로, 입력된 글을 토큰이라는 단위로 나눈 뒤 지금까지의 모든 토큰을 보고 다음에 올 토큰들의 확률을 계산해 하나를 고르고, 그 토큰을 붙여 다시 다음 토큰을 예측하는 과정을 반복해 답을 만듭니다. 이 과정을 효율적으로 처리하는 구조가 Transformer입니다.

그래서 비용과 응답 시간, 길이 제한이 모두 토큰 수로 정해지고, 확률적으로 고르기 때문에 같은 질문에도 답이 조금씩 달라질 수 있습니다. 또 모델은 사실을 조회하는 것이 아니라 학습한 패턴에 따라 그럴듯한 다음 말을 만들기 때문에, 학습 시점 이후의 정보는 모르고 사실이 아닌 내용을 만들어 낼 수도 있습니다.`,
      keywords: [
        '토큰 단위',
        '다음 토큰 확률 예측 반복',
        'Transformer',
        '비용·시간·길이 = 토큰 수',
        '확률적이라 답이 달라짐',
        '사실 조회가 아님·지식 기준일',
      ],
      followUps: ['hallucination', 'context-window'],
      sources: [HF_COURSE, ATTENTION, HF_TOKENIZER],
    },
    {
      id: 'hallucination',
      level: 'basic',
      frequent: true,
      question: '환각(hallucination)은 왜 생기고, 어떻게 줄이나요?',
      answer: `LLM은 입력에 이어질 그럴듯한 토큰을 만들도록 학습되어, 답이 사실인지 스스로 확인하는 과정이 없습니다. 학습 데이터에 없거나 드문 내용, 학습 이후의 정보, 질문이 모호한 경우에도 문장 패턴상 그럴듯한 답을 만들어 내기 때문에 환각이 생깁니다.

줄이려면 답의 근거가 될 문서나 검색 결과를 프롬프트에 함께 넣고 그 자료 안에서만 답하게 하며(RAG), 출처를 함께 제시하게 하고, 근거가 없으면 모른다고 답하도록 지시합니다. 계산이나 데이터 조회는 도구 호출로 실제 코드에 맡기고, 출력 형식을 구조화해 검증 코드로 확인하며, 의료·법률·금액처럼 중요한 결과는 사람의 검토나 추가 검증 단계를 둡니다. 완전히 없앨 수는 없으므로 서비스 설계에서 틀릴 수 있다는 전제를 두는 것이 중요합니다.`,
      keywords: [
        '그럴듯한 토큰 생성·사실 확인 없음',
        '모르는 내용도 생성',
        '근거 자료 제공(RAG)',
        '출처 제시·모르면 모른다',
        '도구로 계산·조회',
        '구조화·검증·사람 검토',
        '완전 제거 불가 전제',
      ],
      sources: [RAG_PAPER],
    },
    {
      id: 'context-window',
      level: 'basic',
      question: '컨텍스트 창(context window)이란 무엇이고, 대화형 서비스에서 왜 중요한가요?',
      answer: `컨텍스트 창은 LLM이 한 번의 요청에서 볼 수 있는 토큰의 최대 길이로, 시스템 지시문, 대화 기록, 넣어 준 문서, 그리고 모델이 생성할 답변까지 모두 이 안에 들어가야 합니다.

LLM API는 요청마다 이전 대화를 기억하지 않으므로, 대화형 서비스는 앱이 이전 대화를 저장해 두었다가 매 요청에 함께 보내야 합니다. 대화가 길어지면 창을 넘거나 입력 토큰이 늘어 비용과 지연이 커지므로, 오래된 대화를 요약하거나 잘라 내고, 필요한 문서만 검색해 넣는 방식으로 관리합니다. 내용이 많아지면 중요한 정보를 놓칠 수도 있어 핵심 지시는 짧고 분명하게 둡니다.`,
      keywords: [
        '한 요청에서 볼 수 있는 최대 토큰',
        '지시·기록·문서·답변 모두 포함',
        '요청마다 기억 없음',
        '앱이 기록을 함께 전송',
        '요약·잘라 내기·필요한 문서만',
        '비용·지연 관리',
      ],
      sources: [CLAUDE_CONTEXT],
    },
    {
      id: 'when-llm',
      level: 'practical',
      question: '서비스에 LLM을 쓸 곳과 쓰지 말아야 할 곳은 어떻게 구분하나요?',
      answer: `LLM은 요약, 번역, 문장 생성, 자유로운 문장에서 정보 추출, 문의 분류, 자연어 질문에 대한 문서 기반 답변처럼 언어를 이해하고 만들어 내는 작업에 강합니다.

반대로 금액 계산, 재고 차감, 권한 확인처럼 항상 정확하고 같은 결과가 나와야 하는 작업이나, 정해진 형식 검증, 정확히 일치하는 검색은 일반 코드와 데이터베이스가 더 빠르고 싸고 정확합니다. 그래서 정확해야 하는 판단은 코드로 두고 언어를 다루는 부분만 LLM에 맡기는 조합이 일반적이며, LLM의 출력은 그대로 믿지 않고 검증한 뒤 사용합니다. 도입 전에는 이 작업을 꼭 LLM으로 해야 하는지, 틀렸을 때 피해가 무엇인지를 먼저 따집니다.`,
      keywords: [
        'LLM = 요약·번역·추출·분류·문서 기반 답변',
        '코드 = 계산·권한·형식 검증·정확 일치',
        '정확한 판단은 코드',
        '언어 부분만 LLM',
        '출력 검증',
        '틀렸을 때 피해 고려',
      ],
      sources: [HF_COURSE],
    },
    {
      id: 'prompt-rag-finetune',
      level: 'advanced',
      question: '회사 문서를 바탕으로 답하게 하려면 미세 조정(fine-tuning)과 RAG 중 무엇을 쓰나요?',
      answer: `회사 문서처럼 모델이 모르는 지식을 답에 쓰게 하려면 보통 RAG를 먼저 선택합니다. 질문과 관련된 문서를 검색해 프롬프트에 넣어 주는 방식이라, 문서가 바뀌면 검색 대상만 갱신하면 되고, 답의 근거가 된 출처를 함께 보여 줄 수 있으며, 사용자별 권한에 따라 볼 수 있는 문서만 넣을 수도 있습니다.

미세 조정은 모델을 우리 데이터로 추가 학습시키는 방법으로, 특정 말투나 출력 형식, 분류 기준을 아주 일관되게 따르게 할 때 효과적입니다. 하지만 학습 데이터 준비와 비용이 크고, 지식이 바뀔 때마다 다시 학습해야 하며, 어떤 근거로 답했는지 보여 주기 어렵습니다. 그래서 먼저 프롬프트 개선, 그다음 RAG로 지식을 보충하고, 형식이나 말투처럼 지식이 아닌 부분을 바꿔야 할 때 미세 조정을 검토합니다.`,
      keywords: [
        '지식 보충 = RAG 우선',
        '문서 갱신이 쉬움',
        '출처 제시·권한별 문서',
        '미세 조정 = 말투·형식·기준 일관성',
        '데이터·비용·재학습 부담',
        '프롬프트 → RAG → 미세 조정',
      ],
      sources: [RAG_PAPER],
    },
  ],
};
