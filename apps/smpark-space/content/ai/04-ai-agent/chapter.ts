import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const AGENTS = {
  title: 'Anthropic — Building effective agents',
  url: 'https://www.anthropic.com/engineering/building-effective-agents',
};
const CONTEXT = {
  title: 'Anthropic — Effective context engineering for AI agents',
  url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
};
const REACT_PAPER = {
  title: 'Yao 외 — ReAct: Synergizing Reasoning and Acting in Language Models',
  url: 'https://arxiv.org/abs/2210.03629',
};
const MCP_ARCH = {
  title: 'Model Context Protocol — Architecture overview',
  url: 'https://modelcontextprotocol.io/docs/learn/architecture',
};
const MCP_SPEC = {
  title: 'Model Context Protocol — Specification',
  url: 'https://modelcontextprotocol.io/specification/latest',
};
const GEMINI_FUNCTIONS = {
  title: 'Google Gemini 문서 — Function calling',
  url: 'https://ai.google.dev/gemini-api/docs/function-calling',
};

export const aiAgent: Chapter = {
  slug: 'ai-agent',
  order: 4,
  title: 'AI 에이전트 — 비서에게 출장 준비 맡기기',
  summary:
    '에이전트 루프, 워크플로와의 차이, 도구 설계, MCP, 컨텍스트 압축과 서브 에이전트, 사람 확인과 기록',
  importance: 'frequent',
  goals: [
    '에이전트가 어떻게 동작하는지 루프로 설명할 수 있습니다.',
    '워크플로와 에이전트 가운데 무엇을 쓸지 까닭을 들어 고를 수 있습니다.',
    'MCP가 무엇을 풀어 주는지, 긴 일에서 컨텍스트를 어떻게 관리하는지 말할 수 있습니다.',
  ],
  minutes: 17,
  prerequisites: '1장(LLM 기초), 2장(LLM 기능 설계의 도구 호출)',
  Note,
  deep: {
    summary:
      '작은 모델에게 진짜로 기차를 예약하게 해 보고, 맴돌거나 끝난 척하는 모습과 MCP로 오가는 글을 봅니다.',
    minutes: 15,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'what-is-agent',
      level: 'basic',
      frequent: true,
      question: 'AI 에이전트란 무엇이고, 어떻게 동작하나요?',
      answer: `AI 에이전트는 목표를 받으면 LLM이 다음에 할 일을 스스로 정해 가며 일하는 시스템입니다. 모델이 쓸 도구와 인자를 고르면, 프로그램이 실제로 실행하고 결과를 대화 기록에 붙여 다시 모델을 부릅니다. 이 루프를 모델이 더 부탁할 것이 없거나 정한 한도에 닿을 때까지 되풀이합니다.

모델이 도구를 직접 실행하는 것이 아니라 요청만 하고, 실행과 권한 확인은 프로그램이 맡습니다. 그래서 최대 횟수와 비용 같은 멈추는 조건, 오류를 모델에게 돌려주는 방법, 중요한 행동 앞의 사람 확인을 프로그램 쪽에 설계합니다.`,
      keywords: [
        '목표만 주고 순서는 모델이',
        '정하기 → 실행 → 결과 보기 되풀이',
        '실행은 프로그램이',
        '멈추는 조건',
      ],
      followUps: ['workflow-vs-agent', 'agent-control'],
      sources: [AGENTS, REACT_PAPER],
    },
    {
      id: 'workflow-vs-agent',
      level: 'practical',
      frequent: true,
      question: '워크플로와 에이전트는 어떻게 다르고, 언제 에이전트를 쓰나요?',
      answer: `다음 단계를 누가 정하느냐가 다릅니다. 워크플로는 LLM을 여러 번 부르더라도 순서를 코드가 미리 정하고, 에이전트는 결과를 보며 모델이 순서를 정합니다.

워크플로는 비용과 시간을 짐작할 수 있고 어느 단계가 틀렸는지 찾기 쉽습니다. 에이전트는 유연하지만 몇 번 돌지 모르고, 걸음이 길수록 실수가 쌓입니다. 그래서 LLM 한 번으로 되는지 먼저 보고, 안 되면 워크플로를, 필요한 단계를 미리 적을 수 없을 때만 에이전트를 씁니다. 원인을 모르는 버그 찾기나 자료 조사처럼 해 봐야 다음이 정해지고, 테스트처럼 스스로 맞았는지 확인할 방법이 있는 일이 어울립니다.`,
      keywords: [
        '순서를 코드가 vs 모델이',
        '예측 가능성 vs 유연함',
        '실수가 쌓인다',
        '단순한 것부터',
        '확인할 방법이 있는 일',
      ],
      followUps: ['agent-control'],
      sources: [AGENTS],
    },
    {
      id: 'what-is-mcp',
      level: 'practical',
      frequent: true,
      question: 'MCP는 무엇이고, 도구 호출과 어떻게 다른가요?',
      answer: `MCP(Model Context Protocol)는 AI 앱과 외부 도구, 자료를 잇는 방법을 정한 공개 규격입니다. 도구 쪽이 MCP 서버를 한 번 만들면 MCP를 지원하는 여러 AI 앱에서 쓸 수 있어, 앱과 도구의 짝마다 연결 코드를 만들지 않아도 됩니다. 호스트(AI 앱) 안의 클라이언트가 서버와 JSON-RPC로 이야기하며, 서버는 도구와 리소스, 프롬프트를 내놓습니다.

도구 호출은 모델이 "이 도구를 이 인자로 써 달라"고 요청하는 기능이고, MCP는 그 도구를 찾고 부르는 방법의 표준입니다. 둘은 함께 쓰입니다. 우리 앱에서만 쓰는 도구 몇 개라면 MCP 없이 함수를 바로 연결하는 편이 간단합니다. 남이 만든 서버를 붙일 때는 도구 설명과 결과도 믿을 수 없는 입력으로 보고 권한을 좁힙니다.`,
      keywords: [
        'AI 앱과 도구의 공통 규격',
        '호스트·클라이언트·서버',
        '도구·리소스·프롬프트',
        '도구 호출과 함께 쓰임',
        '외부 서버는 권한을 좁게',
      ],
      sources: [MCP_ARCH, MCP_SPEC],
    },
    {
      id: 'tool-design',
      level: 'practical',
      question: '에이전트가 도구를 자꾸 잘못 고릅니다. 무엇을 고치겠습니까?',
      answer: `먼저 기록을 보고 어떤 질문에서 어떤 도구를 잘못 골랐는지 모읍니다. 모델은 이름과 설명, 인자 정의만 보고 고르므로 대개 거기에 원인이 있습니다. 하는 일이 비슷한 도구를 합치거나 이름을 분명히 나누고, 설명에 언제 쓰고 언제 쓰지 않는지와 입력의 예를 적습니다.

인자는 열거형과 형식으로 좁혀 틀린 값이 들어갈 틈을 줄이고, 오류에는 어떻게 고치면 되는지 적어 돌려줍니다. 도구가 너무 많으면 상황에 필요한 것만 주고, 결과는 필요한 칸만 돌려줍니다. 고친 뒤에는 모아 둔 사례를 평가 세트로 다시 돌려 정말 나아졌는지, 다른 곳이 나빠지지 않았는지 확인합니다.`,
      keywords: [
        '기록에서 실패 사례 모으기',
        '겹치는 도구 합치기',
        '언제 쓰고 쓰지 않는지',
        '좁은 인자·고칠 수 있는 오류',
        '평가 세트로 다시 확인',
      ],
      sources: [AGENTS, GEMINI_FUNCTIONS],
    },
    {
      id: 'agent-control',
      level: 'practical',
      question: '에이전트가 끝없이 돌거나 잘못된 행동을 하지 않게 하려면 어떻게 하나요?',
      answer: `루프에 최대 걸음 수, 전체 시간, 비용 한도를 두고, 넘으면 지금까지 한 일을 정리해 사람에게 넘깁니다. 같은 도구를 같은 인자로 되풀이하는 것도 알아채 끊습니다.

행동은 되돌릴 수 있는지에 따라 나눕니다. 조회는 자유롭게 두고, 예약이나 삭제처럼 바꾸는 일은 사람 확인을 거치며, 권한은 도구 안에서 코드로 검사합니다. 답을 못 받아 다시 부르는 일이 있으므로 바꾸는 도구에는 멱등성 키를 둡니다. 모든 걸음을 추적 번호로 묶어 기록해, 어디서 잘못된 길로 들어섰는지 따라갈 수 있게 합니다.`,
      keywords: [
        '걸음·시간·비용 한도',
        '되풀이 감지',
        '바꾸는 일은 사람 확인',
        '멱등성 키',
        '걸음마다 기록',
      ],
      followUps: ['agent-eval'],
      sources: [AGENTS],
    },
    {
      id: 'long-context',
      level: 'advanced',
      question: '오래 걸리는 일을 하는 에이전트는 컨텍스트를 어떻게 관리하나요?',
      answer: `모델은 부를 때마다 기록 전체를 다시 읽으므로, 걸음이 늘면 비용이 커지고 창의 한도에 닿으며 한도 안에서도 중요한 내용을 놓치기 쉽습니다. 그래서 꼭 필요한 정보만 남기는 것이 목표입니다.

기록이 차면 결정한 것과 남은 일을 요약해 새 기록으로 시작하고(압축), 이미 쓴 도구 결과는 지웁니다. 할 일 목록과 알아낸 것은 파일이나 DB에 적어 두고 필요할 때 읽습니다. 자료는 미리 다 넣지 않고 검색 도구로 그때 찾게 합니다. 많이 읽어야 하는 조사는 서브 에이전트가 자기 컨텍스트에서 하고 요약만 돌려주게 합니다. 압축은 나중에 중요해질 내용을 잃을 수 있어, 원본을 밖에 남겨 다시 찾을 수 있게 합니다.`,
      keywords: [
        '매번 전체를 다시 읽는다',
        '압축',
        '밖에 적어 두기',
        '필요할 때 찾기',
        '서브 에이전트는 요약만',
      ],
      sources: [CONTEXT],
    },
    {
      id: 'agent-eval',
      level: 'advanced',
      question: '에이전트의 품질은 어떻게 평가하나요?',
      answer: `먼저 결과를 봅니다. 실제와 비슷한 과제를 모으고, 끝난 뒤의 상태가 맞는지를 코드로 확인합니다. 예약이 들어갔는지, 테스트가 통과하는지처럼 말이 아니라 상태를 봅니다. 같은 과제도 돌릴 때마다 달라질 수 있어 여러 번 돌려 성공 비율로 비교합니다.

다음으로 과정을 봅니다. 걸음 수, 비용, 시간, 하면 안 되는 행동을 했는지를 기록에서 잽니다. 맞는 길이 여러 가지일 수 있으므로 정해진 순서와 똑같은지로 채점하지 않습니다. 평가는 실제 데이터가 아닌 격리된 환경에서 돌리고, 운영에서 찾은 실패를 과제로 계속 더합니다.`,
      keywords: [
        '끝난 뒤의 상태로 채점',
        '여러 번 돌려 성공 비율',
        '걸음·비용·금지 행동',
        '순서로 채점하지 않기',
        '격리된 환경',
      ],
      sources: [AGENTS],
    },
  ],
};
