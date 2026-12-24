import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '메모를 어디에 둘까?',
      rows: [
        [
          {
            id: 'q1',
            title: '원본이 본사에 있나?',
            tag: '서버 상태',
            text: '상품 목록, 내 정보',
            ask: true,
          },
        ],
        [
          {
            id: 'a1',
            title: '도구에 맡긴다',
            tag: 'React Query',
            text: '캐시, 다시 가져오기',
            tone: 'accent',
          },
          { id: 'q2', title: '주소로 나누나?', text: '검색어, 페이지', ask: true },
        ],
        [
          { id: 'a2', title: '주소창', tag: 'URL' },
          { id: 'q3', title: '나만 쓰나?', text: '입력 중인 글자', ask: true },
        ],
        [
          { id: 'a3', title: '내 메모판', tag: 'useState' },
          { id: 'q4', title: '가까운 사람끼리?', text: '함께 보는 선택', ask: true },
        ],
        [
          { id: 'a4', title: '부모에게 올린다', tag: 'props', text: '내려 준다' },
          { id: 'q5', title: '자주 바뀌나?', text: '가게 전체가 쓴다', ask: true },
        ],
        [
          { id: 'a5', title: '공용 게시판', tag: 'Context', tone: 'link' },
          { id: 'a6', title: '전역 상태 도구', tag: 'Zustand · Redux', text: '필요한 줄만 본다' },
        ],
      ],
    },
    {
      title: '가게 밖과 연결하기: useEffect',
      apart: true,
      rows: [
        [
          { id: 'e1', title: '화면이 정해진 뒤 연결', tag: 'useEffect', tone: 'accent' },
          { id: 'e2', title: '쓰는 값이 바뀌면', tag: '의존성 배열' },
        ],
        [{ id: 'e3', title: '연결을 끊는다', tag: '정리 함수', text: '가게를 나갈 때도' }],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'a1', label: '그렇다' },
    { from: 'q1', to: 'q2', label: '아니다' },
    { from: 'q2', to: 'a2', label: '그렇다' },
    { from: 'q2', to: 'q3', label: '아니다' },
    { from: 'q3', to: 'a3', label: '그렇다' },
    { from: 'q3', to: 'q4', label: '아니다' },
    { from: 'q4', to: 'a4', label: '그렇다' },
    { from: 'q4', to: 'q5', label: '아니다' },
    { from: 'q5', to: 'a5', label: '가끔' },
    { from: 'q5', to: 'a6', label: '자주' },
    { from: 'e1', to: 'e2' },
    { from: 'e2', to: 'e3', label: '끊고' },
    { from: 'e3', to: 'e1', label: '다시 연결', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '메모판의 규칙',
    rows: [
      {
        parts: [
          {
            title: '함수가 끝나도 기억한다',
            tag: '훅',
            text: '부른 순서로 구분한다. 조건문 안에서 쓰지 않는다',
            tone: 'accent',
          },
          { title: '전달만 하는 문제', tag: 'props 드릴링', text: '게시판이나 도구로 줄인다' },
        ],
      },
    ],
  },
  {
    title: '조심할 것',
    rows: [
      {
        parts: [
          {
            title: '계산이나 클릭 처리',
            tag: 'useEffect가 아니다',
            text: '그냥 계산하거나 누르는 함수에서',
          },
          { title: '늦게 온 답이 덮는다', tag: '경쟁 상태', text: '지난 질문의 답은 버린다' },
        ],
      },
      {
        parts: [
          {
            title: '타이머가 옛날 메모를 들고 있다',
            tag: '낡은 클로저',
            text: '지금 값에 더해 달라고 부탁한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '입력칸의 원본은 어디에',
    rows: [
      {
        parts: [
          { title: '내 메모판에', tag: '제어 컴포넌트', text: '치는 동안 검사하기 쉽다' },
          {
            title: '입력칸이 그대로',
            tag: '비제어 컴포넌트',
            text: '칸이 많아도 가볍다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
