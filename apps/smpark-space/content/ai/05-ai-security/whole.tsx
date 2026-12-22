import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '글이 들어온다',
      rows: [
        [
          {
            id: 'in',
            title: '남이 쓴 글이 섞였나?',
            tag: '믿을 수 없는 입력',
            text: '메일, 웹페이지, 문서',
            ask: true,
          },
        ],
        [
          {
            id: 'tag',
            title: '자료라고 표시하고 검사',
            tag: '가드레일, 평가 세트',
            text: '문턱을 높일 뿐이다',
          },
          { id: 'own', title: '내가 쓴 글', tag: '사용자 입력' },
        ],
      ],
    },
    {
      title: '비서가 읽는다',
      rows: [
        [
          {
            id: 'llm',
            title: '지시와 자료가 한 줄로 보인다',
            tag: 'LLM',
            text: '속을 수 있다고 본다',
            tone: 'accent',
          },
        ],
        [{ id: 'want', title: '무엇을 하려 하나?', ask: true }],
      ],
    },
    {
      title: '코드로 끊는다',
      rows: [
        [
          { id: 'out', title: '답을 보여 준다', tag: '출력', text: '믿지 않고 검사' },
          { id: 'tool', title: '도구를 부른다', tag: '도구 호출', text: '필요한 것만 준다' },
        ],
        [
          {
            id: 'esc',
            title: '바꿔서 그린다',
            tag: '이스케이프',
            text: '그림 주소는 CSP로 좁힌다',
            tone: 'link',
          },
          {
            id: 'auth',
            title: '해도 되는 사람?',
            tag: '접근 제어',
            text: '세션으로 확인',
            ask: true,
          },
        ],
        [
          { id: 'deny', title: '거절한다', text: '기록을 남긴다' },
          { id: 'appr', title: '되돌리기 어렵나?', ask: true },
        ],
        [
          { id: 'hum', title: '누구에게 무엇을 보이고 묻는다', tag: '사람 확인', tone: 'accent' },
          { id: 'run', title: '실행하고 적어 둔다', tag: '감사 로그', tone: 'link' },
        ],
      ],
    },
    {
      title: '막지 못하면: 프롬프트 인젝션 사고',
      apart: true,
      rows: [
        [
          { id: 'a1', title: '편지에 숨긴 지시', tag: '간접 프롬프트 인젝션' },
          { id: 'a2', title: '금고를 연다', tag: '과도한 권한 위임' },
          { id: 'a3', title: '밖으로 보낸다', tag: '정보 빼돌리기', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'in', to: 'tag', label: '그렇다' },
    { from: 'in', to: 'own', label: '아니다' },
    { from: 'tag', to: 'llm' },
    { from: 'own', to: 'llm' },
    { from: 'llm', to: 'want' },
    { from: 'want', to: 'out', label: '답하기' },
    { from: 'want', to: 'tool', label: '행동' },
    { from: 'out', to: 'esc' },
    { from: 'tool', to: 'auth' },
    { from: 'auth', to: 'deny', label: '아니다' },
    { from: 'auth', to: 'appr', label: '그렇다' },
    { from: 'appr', to: 'hum', label: '그렇다' },
    { from: 'appr', to: 'run', label: '아니다' },
    { from: 'hum', to: 'run', label: '허락' },
    { from: 'a1', to: 'a2' },
    { from: 'a2', to: 'a3' },
  ],
};

const APART: IStage[] = [
  {
    title: '셋이 모이지 않게: 하나만 빼도 안 샌다',
    rows: [
      {
        parts: [
          { title: '비밀 정보에 닿는다', tag: '고객 DB' },
          { title: '남의 글을 읽는다', tag: '웹, 메일' },
          { title: '밖으로 나간다', tag: '메일, 그림 주소', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '둘로 나누기',
    rows: [
      {
        parts: [
          { title: '읽는 쪽', tag: '도구가 없다', text: '정해진 칸에만 적는다' },
          { title: '일하는 쪽', tag: '도구가 있다', text: '원문은 보지 않는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '받아쓴 글을 그대로 쓰면',
    rows: [
      {
        parts: [
          { title: '화면에', tag: 'XSS' },
          { title: 'DB에', tag: 'SQL 인젝션' },
          { title: '주소로', tag: 'SSRF' },
        ],
      },
    ],
  },
  {
    title: '보여 주지 않는다',
    rows: [
      {
        parts: [
          { title: '권한 없는 문서', tag: '검색할 때 뺀다', text: 'RAG' },
          { title: '비밀값', tag: '시스템 프롬프트', text: '적지 않는다' },
          { title: '개인정보', tag: '마스킹' },
        ],
      },
    ],
  },
  {
    title: '가두고 한도를 둔다',
    rows: [
      {
        parts: [
          { title: '코드 실행은 갇힌 방에서', tag: '샌드박스' },
          { title: '토큰 양과 걸음 수', tag: '요청 제한' },
          { title: '남이 만든 도구', tag: 'MCP 서버', text: '설명도 의심한다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
