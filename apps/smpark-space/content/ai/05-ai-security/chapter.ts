import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const OWASP_LLM = {
  title: 'OWASP — GenAI LLM Top 10 2026',
  url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
};
const OWASP_AGENTIC = {
  title: 'OWASP — Top 10 for Agentic Applications for 2026',
  url: 'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/',
};
const OWASP_INJECTION = {
  title: 'OWASP — Prompt Injection',
  url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
};
const OWASP_AGENCY = {
  title: 'OWASP — Excessive Agency',
  url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/',
};
const OWASP_OUTPUT = {
  title: 'OWASP — Improper Output Handling',
  url: 'https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/',
};
const OWASP_SHEET = {
  title: 'OWASP Cheat Sheet — LLM Prompt Injection Prevention',
  url: 'https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html',
};
const TRIFECTA = {
  title: 'Simon Willison — The lethal trifecta for AI agents',
  url: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/',
};

export const aiSecurity: Chapter = {
  slug: 'ai-security',
  order: 5,
  title: 'AI 보안 — 가짜 쪽지에 속는 비서',
  summary:
    '직접·간접 프롬프트 인젝션, 정보가 새는 세 가지 조건, 과도한 권한 위임, 출력 다루기, 정보 노출, 사용량 공격',
  importance: 'frequent',
  goals: [
    '프롬프트 인젝션이 왜 생기고 왜 완전히 막기 어려운지 설명할 수 있습니다.',
    '모델이 속아도 피해가 작은 구조를 설계할 수 있습니다.',
    '모델의 출력과 도구 호출을 어디에서 어떻게 검증하는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '4장(AI 에이전트), 보안 1장(접근 제어와 인젝션)',
  Note,
  deep: {
    summary:
      '메일 요약을 맡긴 모델이 고객 명단을 보내 버리는 과정과, 도구를 뺐을 때 달라지는 것을 봅니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-prompt-injection',
      level: 'basic',
      frequent: true,
      question: '프롬프트 인젝션이란 무엇이고, SQL 인젝션과 무엇이 같고 다른가요?',
      answer: `프롬프트 인젝션은 모델이 읽는 글에 지시를 넣어 원래 역할 대신 공격자의 말을 따르게 하는 공격입니다. 사용자가 직접 적는 직접 방식과, 웹페이지나 메일, 문서에 숨겨 두고 다른 사용자가 그것을 처리할 때 작동하게 하는 간접 방식이 있습니다.

명령과 자료가 한 통로로 섞이는 것이 원인이라는 점은 SQL 인젝션과 같습니다. 다른 점은 해결책입니다. SQL은 파라미터 바인딩으로 명령과 값을 확실히 나눌 수 있지만, LLM은 모두 같은 토큰으로 읽기 때문에 확실히 나누는 방법이 아직 없습니다. 그래서 줄이는 방법과 함께, 속았을 때 피해를 막는 권한 설계가 필요합니다.`,
      keywords: [
        '읽는 글에 숨긴 지시',
        '직접·간접',
        '명령과 자료가 섞임',
        '파라미터 바인딩 같은 해결책이 없음',
        '피해를 줄이는 설계',
      ],
      followUps: ['prevent-injection', 'lethal-trifecta'],
      sources: [OWASP_INJECTION, OWASP_LLM],
    },
    {
      id: 'prevent-injection',
      level: 'practical',
      frequent: true,
      question: '프롬프트 인젝션은 어떻게 막나요?',
      answer: `하나로 막을 수 없어 여러 겹으로 막습니다. 먼저 확률을 낮춥니다. 외부 자료를 태그로 구분해 자료로만 다루게 하고, 입력과 출력을 검사하는 가드레일을 두고, 공격 예시를 평가 세트에 넣어 바꿀 때마다 확인합니다.

진짜 벽은 모델 밖에 둡니다. 도구를 꼭 필요한 것만 주고, 실행할 때는 로그인한 사용자의 권한을 코드로 확인하고, 되돌리기 어려운 행동에는 사람 확인을 받습니다. 모델의 출력은 믿을 수 없는 입력으로 보고 검증하며, 밖으로 나가는 주소는 허용 목록으로 좁힙니다. "지시를 무시하지 마세요" 같은 문장만으로 막았다고 보지 않습니다.`,
      keywords: [
        '여러 겹으로',
        '태그 구분·가드레일·공격 평가',
        '도구 안의 권한 확인',
        '사람 확인',
        '나가는 길은 허용 목록',
      ],
      followUps: ['excessive-agency', 'llm-output'],
      sources: [OWASP_SHEET, OWASP_INJECTION],
    },
    {
      id: 'excessive-agency',
      level: 'practical',
      question: 'LLM에게 사내 시스템을 다루는 도구를 줄 때 권한은 어떻게 설계하나요?',
      answer: `기능, 권한, 자율을 따로 줄입니다. 기능은 그 일에 필요한 도구만 주고, 아무 명령이나 실행하는 도구 대신 한 가지 일만 하는 도구를 만듭니다. 권한은 조회만 한다면 읽기 전용 계정을 쓰고, 공용 관리자 계정이 아니라 요청한 사용자의 권한으로 실행합니다. 사용자 id는 모델이 준 인자가 아니라 로그인 세션에서 가져옵니다.

자율은 행동의 위험에 맞춥니다. 조회는 자동으로 하고, 결제나 삭제, 외부 발송은 대상과 내용을 그대로 보여 준 뒤 승인을 받습니다. 모든 도구 호출은 누가 요청했는지와 함께 감사 로그에 남기고, 문제가 생기면 도구를 바로 끌 수 있게 합니다.`,
      keywords: [
        '기능·권한·자율 줄이기',
        '사용자 권한으로 실행',
        'id는 세션에서',
        '위험한 행동은 내용 보여 주고 승인',
        '감사 로그·끄는 스위치',
      ],
      sources: [OWASP_AGENCY, OWASP_AGENTIC],
    },
    {
      id: 'llm-output',
      level: 'practical',
      question: 'LLM이 만든 답을 화면에 보여 주거나 실행할 때 무엇을 조심해야 하나요?',
      answer: `모델의 출력은 공격자가 간접으로 바꿀 수 있으므로 사용자 입력처럼 믿지 않습니다. 화면에는 이스케이프해서 보여 주고, 마크다운을 HTML로 바꿀 때는 위험한 태그와 주소를 걸러 XSS를 막습니다.

특히 그림 주소를 조심합니다. 모델이 비밀 정보를 주소에 붙인 그림을 출력하면, 브라우저가 그림을 받으려는 순간 정보가 밖으로 나갑니다. 그림과 링크의 주소를 허용 목록으로 제한하고 CSP의 img-src로 한 번 더 막습니다. SQL이나 셸 명령, 요청 주소로 쓸 때도 검증하고, 읽기 전용 권한과 허용 목록 안에서만 실행합니다.`,
      keywords: [
        '출력도 믿을 수 없는 입력',
        'XSS',
        '그림 주소로 정보가 샌다',
        '허용 목록·CSP img-src',
        'SQL·명령은 좁은 권한으로',
      ],
      sources: [OWASP_OUTPUT, TRIFECTA],
    },
    {
      id: 'lethal-trifecta',
      level: 'advanced',
      question:
        '메일을 읽고 요약하고 답장까지 하는 에이전트를 만든다면, 보안을 어떻게 설계하겠습니까?',
      answer: `이 에이전트는 비밀 정보(메일함), 믿을 수 없는 글(받은 메일), 밖으로 나가는 길(답장)을 모두 가집니다. 받은 메일에 숨긴 지시로 다른 메일의 내용을 공격자에게 보내게 할 수 있으므로, 셋이 한곳에 모이지 않게 나눕니다.

받은 메일을 읽는 모델에는 도구를 주지 않고, 종류와 날짜처럼 정해진 칸으로만 결과를 내게 합니다. 도구를 가진 쪽은 원문이 아니라 그 값만 받습니다. 답장은 초안까지만 만들고, 받는 사람과 내용을 사용자에게 보여 준 뒤 사용자가 보냅니다. 받는 사람은 원래 보낸 사람으로 제한하고, 화면에서는 외부 그림을 막습니다.

대신 자동화의 편리함이 줄어듭니다. 승인이 너무 잦으면 읽지 않고 누르게 되므로, 새 수신자나 첨부 파일처럼 위험한 경우에 확인을 모읍니다.`,
      keywords: [
        '비밀·믿을 수 없는 글·나가는 길',
        '읽는 쪽과 일하는 쪽 나누기',
        '정해진 칸으로만 전달',
        '초안까지만, 보내기는 사람',
        '편리함과 맞바꿈',
      ],
      sources: [TRIFECTA, OWASP_AGENTIC],
    },
    {
      id: 'rag-leak',
      level: 'advanced',
      question: '사내 문서 챗봇이 권한 없는 직원에게 인사 문서 내용을 답했습니다. 어디를 고치나요?',
      answer: `먼저 해당 문서를 검색 대상에서 빼 더 새지 않게 하고, 기록으로 누가 무엇을 봤는지 범위를 확인합니다. 원인은 대개 검색 단계에서 사용자의 권한을 보지 않은 것입니다.

문서를 색인할 때 볼 수 있는 부서나 역할을 함께 저장하고, 검색할 때 로그인한 사용자의 권한으로 거릅니다. 찾은 뒤 모델에게 말하지 말라고 지시하는 것은 방어가 아닙니다. 원본의 권한이 바뀌거나 문서가 지워지면 색인에도 곧 반영되게 하고, 답을 캐시한다면 권한이 다른 사용자끼리 섞이지 않게 키를 나눕니다. 마지막으로 권한이 다른 계정들로 물어보는 테스트를 평가 세트에 더합니다.`,
      keywords: [
        '먼저 막고 범위 확인',
        '검색 단계의 권한 필터',
        '프롬프트 지시는 방어가 아님',
        '권한 변경을 색인에 반영',
        '캐시 키 분리',
      ],
      sources: [OWASP_LLM],
    },
  ],
};
