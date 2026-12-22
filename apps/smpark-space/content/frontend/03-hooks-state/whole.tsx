import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '메모하기',
    next: '메모를 어디에 둘까?',
    rows: [
      {
        parts: [
          {
            title: '함수가 끝나도 기억한다',
            tag: '훅',
            text: '부른 순서로 구분한다. 조건문 안에서 쓰지 않는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '메모의 자리: 위에서부터 묻는다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '원본이 본사에?', tag: '서버 상태' },
          {
            title: '도구에 맡긴다',
            tag: 'React Query',
            text: '캐시, 다시 가져오기',
            tone: 'accent',
          },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '주소로 나누나?', text: '검색어, 페이지' },
          { title: '주소창', tag: 'URL' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '나만 쓰나?', text: '입력 중인 글자' },
          { title: '내 메모판', tag: 'useState' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '옆 사람도?', text: '함께 보는 선택' },
          { title: '부모에게 올린다', tag: 'props로 내려 준다' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '가게 전체가?', text: '가끔 바뀐다' },
          { title: '공용 게시판', tag: 'Context', tone: 'link' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '가게 전체가?', text: '자주 바뀐다. 필요한 줄만 본다' },
          { title: '전역 상태 도구', tag: 'Zustand · Redux' },
        ],
      },
      {
        parts: [
          {
            title: '쓰지도 않으면서 전달만 하는 문제',
            tag: 'props 드릴링',
            text: '게시판이나 도구로 줄인다',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '가게 밖과 연결하기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '화면이 정해진 뒤', tag: 'useEffect', text: '연결한다', tone: 'accent' },
          { title: '쓰는 값이 바뀌면', tag: '의존성 배열', text: '끊고 다시' },
          { title: '나갈 때', tag: '정리 함수', text: '연결을 끊는다' },
        ],
      },
      {
        parts: [
          { title: '계산이나 클릭 처리에는 필요 없다', text: '그냥 계산하거나 누르는 함수에서' },
        ],
      },
      {
        parts: [
          { title: '늦게 온 답이 덮는다', tag: '경쟁 상태', text: '지난 질문의 답은 버린다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
