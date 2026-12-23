import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const CLAUDE_PROMPT = {
  title: 'Claude 문서 — Prompt engineering overview',
  url: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview',
};
const CLAUDE_TOOLS = {
  title: 'Claude 문서 — Tool use overview',
  url: 'https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview',
};
const OPENAI_STRUCTURED = {
  title: 'OpenAI 문서 — Structured outputs',
  url: 'https://platform.openai.com/docs/guides/structured-outputs',
};
const OPENAI_FUNCTIONS = {
  title: 'OpenAI 문서 — Function calling',
  url: 'https://platform.openai.com/docs/guides/function-calling',
};
const GEMINI_PROMPT = {
  title: 'Google Gemini 문서 — Prompt design strategies',
  url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies',
};
const JSON_SCHEMA = { title: 'JSON Schema', url: 'https://json-schema.org/' };

export const llmAppDesign: Chapter = {
  slug: 'llm-app-design',
  order: 2,
  title: 'LLM 기능 설계 — 똑똑한 새 직원에게 일 맡기기',
  summary:
    '시스템 프롬프트와 예시, 구조화 출력과 검증, 도구 호출의 흐름과 도구 설계, 스트리밍·재시도·비용 관리, 평가 세트',
  importance: 'core',
  goals: [
    '좋은 프롬프트의 요소를 말할 수 있습니다.',
    '구조화 출력과 도구 호출이 어떻게 동작하는지 설명할 수 있습니다.',
    'LLM 호출의 지연·실패·비용과 품질 평가를 어떻게 다루는지 말할 수 있습니다.',
  ],
  minutes: 22,
  prerequisites: '1장(LLM 기초), 백엔드 7장(장애에 버티는 서버)',
  Note,
  deep: {
    summary: '작은 모델에게 일을 시켜 양식이 틀리는 때와 손님의 글에 속는 순간을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'prompt-elements',
      level: 'basic',
      frequent: true,
      question: '서비스에서 쓸 프롬프트는 어떻게 작성하나요?',
      answer: `시스템 프롬프트에 모델의 역할과 목적, 지켜야 할 규칙을 분명하게 적습니다. "짧게" 같은 모호한 표현 대신 "3문장 이내"처럼 구체적으로 쓰고, 규칙에는 이유를 함께 알려 주면 더 잘 따릅니다. 원하는 입력과 출력의 예시를 몇 개 보여 주면 형식과 판단 기준을 맞추기 쉽습니다.

사용자 입력은 태그 등으로 감싸 지시와 구분하고 데이터로 취급하게 하며, 출력은 구조화된 형식으로 받도록 지정합니다. 프롬프트는 결과에 큰 영향을 주므로 코드처럼 저장소에서 버전 관리하고, 바꿀 때마다 평가 세트로 변경 전후의 품질을 비교합니다.`,
      keywords: [
        '역할·목적·규칙',
        '구체적 표현',
        '규칙의 이유',
        '예시(few-shot)',
        '사용자 입력은 태그로 구분',
        '구조화 출력',
        '버전 관리·평가 비교',
      ],
      followUps: ['structured-output', 'tool-calling'],
      sources: [CLAUDE_PROMPT, GEMINI_PROMPT],
    },
    {
      id: 'structured-output',
      level: 'practical',
      frequent: true,
      question: 'LLM의 출력을 프로그램에서 안정적으로 쓰려면 어떻게 하나요?',
      answer: `자유로운 문장 대신 JSON 같은 구조화된 형식으로 받습니다. 프롬프트로 형식을 지시하는 것만으로는 가끔 형식이 깨질 수 있으므로, 많은 LLM API가 제공하는 JSON 스키마 기반 구조화 출력 기능을 써서 정해진 필드와 타입으로 답하도록 강제합니다.

그래도 받은 결과는 그대로 믿지 않고 zod 같은 도구로 런타임 검증해 필수 값이 있는지, 값이 허용 목록에 있는지, 길이와 형식이 맞는지 확인합니다. 검증에 실패하면 오류 내용을 알려 주며 한 번 다시 요청하거나, 기본값이나 사람 검토로 넘기는 대체 경로를 둡니다. 또 결과의 확신 정도를 함께 받아 낮으면 추가 확인하도록 설계하기도 합니다.`,
      keywords: [
        'JSON 구조화 출력',
        '프롬프트 지시만으로는 불안정',
        '스키마 기반 강제 기능',
        '런타임 검증(zod)',
        '실패 시 재요청·대체 경로',
        '확신도로 추가 확인',
      ],
      sources: [OPENAI_STRUCTURED, JSON_SCHEMA],
    },
    {
      id: 'tool-calling',
      level: 'practical',
      frequent: true,
      question: 'LLM의 도구 호출(function calling)은 어떻게 동작하고, 설계할 때 무엇을 주의하나요?',
      answer: `앱이 요청에 사용할 수 있는 도구의 이름, 설명, 인자 스키마를 함께 보내면, 모델은 필요하다고 판단할 때 직접 실행하는 대신 어떤 도구를 어떤 인자로 호출할지 응답합니다. 앱이 그 도구를 실제로 실행해 결과를 다시 모델에 전달하고, 모델은 결과를 바탕으로 최종 답을 만들거나 다른 도구를 이어서 요청합니다.

모델은 설명을 보고 도구를 고르므로 이름과 설명을 분명하게 쓰고, 인자는 열거형과 형식으로 좁게 정의합니다. 모델이 준 인자는 신뢰하지 않고 도구 안에서 입력 검증과 권한 확인을 하며, 주문 취소나 결제처럼 되돌릴 수 없는 쓰기 작업은 사용자 확인을 거쳐 실행합니다. 결과는 필요한 만큼만 돌려줘 컨텍스트와 비용을 아끼고, 도구 호출 과정을 기록해 문제를 추적합니다.`,
      keywords: [
        '도구 이름·설명·인자 스키마 전달',
        '모델은 호출을 요청만',
        '앱이 실행 후 결과 전달',
        '분명한 설명·좁은 인자',
        '도구 안에서 검증·권한 확인',
        '쓰기 작업은 사용자 확인',
        '결과 최소화·기록',
      ],
      sources: [CLAUDE_TOOLS, OPENAI_FUNCTIONS],
    },
    {
      id: 'llm-ops',
      level: 'practical',
      question: 'LLM API 호출이 느리거나 실패하거나 비용이 클 때 어떻게 대응하나요?',
      answer: `LLM 호출은 외부 API 호출이므로 일반적인 장애 대응을 그대로 적용합니다. 응답이 길어 느린 경우 생성되는 대로 스트리밍해 사용자가 기다리는 체감 시간을 줄이고, 오래 걸리는 작업은 메시지 큐로 비동기 처리합니다. 실패에는 타임아웃과 지수 백오프 재시도를 두고, 계속 실패하면 대체 응답이나 기능 축소로 핵심 기능을 지킵니다.

비용은 요청당 토큰 수와 요청 수로 정해지므로, 사용자별 처리율 제한과 사용량 한도를 두고, 프롬프트와 넣는 자료를 필요한 만큼으로 줄이며, 같은 요청은 결과를 캐시하고, 간단한 작업은 더 작은 모델로 처리합니다. 요청별 토큰 수, 지연 시간, 오류, 도구 호출을 기록해 비용과 품질을 모니터링하되 개인정보는 가려서 남깁니다.`,
      keywords: [
        '외부 호출 장애 대응 적용',
        '스트리밍',
        '긴 작업은 비동기',
        '타임아웃·백오프·대체 응답',
        '처리율 제한·사용량 한도',
        '프롬프트 축소·캐시·작은 모델',
        '토큰·지연·오류 기록',
      ],
      sources: [CLAUDE_PROMPT],
    },
    {
      id: 'llm-chat',
      level: 'practical',
      question: '기존 상담 채팅에 LLM 자동 답변을 붙인다면 어떻게 설계하겠습니까?',
      answer: `LLM API는 호출마다 상태를 기억하지 않으므로 대화를 우리 DB에 저장하고, 호출할 때 최근 대화와 앞부분의 요약을 함께 보냅니다. 전부 보내면 대화가 길어질수록 비용과 지연이 커집니다.

사용자의 메시지는 LLM을 부르기 전에 저장해 호출이 실패해도 남게 하고, 답변은 생성되는 대로 스트리밍하다가 끝나면 저장합니다. 메시지마다 고유 번호를 붙여 다시 보낸 메시지에 답을 두 번 만들지 않습니다.

사용자가 상담원을 찾거나, 근거 자료가 없거나, 환불처럼 되돌리기 어려운 요청이면 사람에게 넘기고 자동 답변을 멈춥니다. 처음에는 LLM이 초안만 쓰고 상담원이 확인해 보내게 하면 위험이 작습니다. AI가 답한다는 것과 외부 서비스로 전송된다는 것을 알리고, 개인정보는 가리고, 사용자별 한도를 둡니다.`,
      keywords: [
        '호출마다 기억 없음 → 대화를 직접 저장',
        '최근 대화 + 요약',
        '부르기 전에 저장',
        '메시지 번호로 중복 방지',
        '사람에게 넘기면 자동 답변 중지',
        '초안 방식으로 시작',
        'AI 사용 안내·개인정보·한도',
      ],
      followUps: ['llm-ops'],
      sources: [
        {
          title: 'Claude 문서 — Working with the Messages API',
          url: 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages',
        },
      ],
    },
    {
      id: 'llm-eval',
      level: 'advanced',
      question: 'LLM 기능의 품질은 어떻게 평가하고 관리하나요?',
      answer: `LLM은 프롬프트나 모델을 조금만 바꿔도 어떤 입력에서는 좋아지고 다른 입력에서는 나빠질 수 있어, 감으로 판단하지 않고 평가 세트를 만들어 관리합니다. 실제와 비슷한 입력들과 기대 결과를 모아 두고, 변경할 때마다 전체를 실행해 점수를 비교해 품질이 떨어지는 변경을 막습니다.

분류나 정보 추출처럼 정답이 정해진 작업은 코드로 정확도를 계산하고, 요약이나 답변처럼 정답이 여러 형태인 작업은 평가 기준표를 만들어 사람이 채점하거나 다른 LLM이 기준표에 따라 채점하게 하며, 그 채점도 일부를 사람이 확인합니다. 운영 중에는 사용자 피드백, 재질문 비율, 대체 경로로 넘어간 비율 같은 신호를 수집해 실패 사례를 평가 세트에 계속 추가합니다.`,
      keywords: [
        '변경마다 품질이 흔들림',
        '평가 세트(입력 + 기대 결과)',
        '변경 전후 자동 비교',
        '정답형 = 코드로 정확도',
        '서술형 = 기준표·사람·LLM 채점',
        '운영 피드백으로 세트 확장',
      ],
      sources: [CLAUDE_PROMPT],
    },
  ],
};
