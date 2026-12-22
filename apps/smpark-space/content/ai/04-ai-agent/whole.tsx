import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '부탁을 받는다',
      rows: [
        [
          {
            id: 'goal',
            title: '출장을 준비해 줘',
            tag: '목표',
            text: '순서는 적혀 있지 않다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: 'AI 에이전트가 되풀이한다: 에이전트 루프',
      rows: [
        [
          {
            id: 'ctx',
            title: '수첩을 처음부터 읽는다',
            tag: '컨텍스트 창',
            text: '모델은 기억이 없다',
          },
        ],
        [{ id: 'llm', title: '다음 할 일을 정한다', tag: 'LLM' }],
        [{ id: 'q', title: '더 부탁할 것이 있나?', tag: '도구 호출', ask: true }],
        [
          { id: 'risk', title: '되돌리기 어려운가?', tag: '예약, 결제', ask: true },
          { id: 'done', title: '결과를 정리한다', tag: '완료', tone: 'link' },
        ],
        [
          { id: 'ask', title: '사람에게 묻는다', tag: '사람 확인', tone: 'accent' },
          {
            id: 'run',
            title: '대신 실행한다',
            tag: '우리 프로그램',
            text: '권한 확인도 여기서',
            tone: 'accent',
          },
        ],
        [{ id: 'rec', title: '결과와 오류를 적는다', tag: '기록', text: '걸음마다 추적 번호' }],
        [{ id: 'lim', title: '한도를 넘었나?', tag: '걸음 · 시간 · 비용', ask: true }],
        [{ id: 'stop', title: '사람에게 넘긴다', tag: '중단', text: '한 일을 정리해서' }],
      ],
    },
    {
      title: '에이전트가 꼭 필요한가',
      apart: true,
      rows: [
        [{ id: 'w1', title: '한 번 부르면 되나?', ask: true }],
        [
          { id: 'w2', title: '그것으로 끝', tag: 'LLM 한 번' },
          { id: 'w3', title: '순서를 미리 아나?', ask: true },
        ],
        [
          {
            id: 'w4',
            title: '코드가 순서를 정한다',
            tag: '워크플로',
            text: '싸고 짐작할 수 있다',
            tone: 'link',
          },
          {
            id: 'w5',
            title: '모델이 순서를 정한다',
            tag: '에이전트',
            text: '유연하고 비싸다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '공통 콘센트: MCP',
      apart: true,
      rows: [
        [
          { id: 'h', title: 'AI 앱', tag: '호스트', text: '허락을 받는다' },
          { id: 'c', title: '연결 담당', tag: '클라이언트', text: '서버마다 하나' },
          {
            id: 's',
            title: '도구를 내놓는다',
            tag: '서버',
            text: '도구, 리소스, 프롬프트',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'goal', to: 'ctx' },
    { from: 'ctx', to: 'llm' },
    { from: 'llm', to: 'q' },
    { from: 'q', to: 'risk', label: '있다' },
    { from: 'q', to: 'done', label: '없다' },
    { from: 'risk', to: 'ask', label: '그렇다' },
    { from: 'risk', to: 'run', label: '아니다' },
    { from: 'ask', to: 'run', label: '허락' },
    { from: 'run', to: 'rec' },
    { from: 'rec', to: 'lim' },
    { from: 'lim', to: 'stop', label: '넘었다' },
    { from: 'lim', to: 'ctx', label: '아직이면 다시', back: true, side: 'left' },
    { from: 'w1', to: 'w2', label: '그렇다' },
    { from: 'w1', to: 'w3', label: '아니다' },
    { from: 'w3', to: 'w4', label: '그렇다' },
    { from: 'w3', to: 'w5', label: '아니다' },
    { from: 'h', to: 'c' },
    { from: 'c', to: 's' },
  ],
};

const APART: IStage[] = [
  {
    title: '수첩이 넘치지 않게',
    rows: [
      {
        parts: [
          { title: '요약해 옮긴다', tag: '압축' },
          { title: '밖에 적는다', tag: '파일, DB' },
        ],
      },
      {
        parts: [
          { title: '필요할 때 찾는다', tag: '검색 (RAG)' },
          { title: '다른 비서에게', tag: '서브 에이전트', text: '요약만 받는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '헷갈리지 않는 도구',
    rows: [
      {
        parts: [
          { title: '적고 분명하게', tag: '이름과 설명' },
          { title: '필요한 만큼만', tag: '짧은 결과' },
          { title: '두 번 해도 한 번', tag: '멱등성 키' },
        ],
      },
    ],
  },
  {
    title: '잘하고 있나',
    rows: [
      {
        parts: [
          { title: '끝난 상태를 본다', tag: '평가 세트', text: '결과' },
          { title: '걸음과 비용을 본다', tag: '추적 기록', text: '과정' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
