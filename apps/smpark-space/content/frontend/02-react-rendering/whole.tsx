import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '상황이 바뀐다',
    next: '함수를 다시 실행한다',
    rows: [
      {
        parts: [
          { title: '내 기억이 바뀜', tag: 'state', tone: 'accent' },
          { title: '부모가 다시 렌더링', text: 'props가 그대로여도' },
          { title: '게시판이 바뀜', tag: 'Context' },
        ],
      },
    ],
  },
  {
    title: '지시서 새로 쓰기',
    next: '이전 지시서와 비교한다',
    rows: [
      {
        parts: [
          { title: '작가', tag: '컴포넌트', text: 'props + state → 화면 모습' },
          {
            title: '지시서',
            tag: '가상 DOM',
            text: '가벼운 객체. 화면은 아직 그대로',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '달라진 곳 찾기',
    next: '달라진 곳만 고친다',
    rows: [
      {
        parts: [
          {
            title: '두 장을 비교',
            tag: '재조정',
            text: '같은 자리, 같은 종류면 그대로',
            tone: 'accent',
          },
          { title: '배우 이름표', tag: 'key', text: '고유한 id로. index는 자리표일 뿐' },
        ],
      },
    ],
  },
  {
    title: '무대 바꾸기',
    rows: [
      { parts: [{ title: '진짜 무대', tag: '커밋 → DOM', text: '조명만 바꾼다', tone: 'accent' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '지시서를 건너뛰기: 느린 곳을 재고 나서',
    from: [2],
    rows: [
      {
        parts: [
          { title: '결과를 다시 쓴다', tag: 'React.memo', text: 'props가 같으면' },
          { title: '값을 기억', tag: 'useMemo' },
          { title: '함수를 기억', tag: 'useCallback' },
        ],
      },
    ],
  },
  {
    title: '급한 일 먼저',
    from: [2],
    rows: [
      {
        parts: [
          { title: '지시서 쓰기를 조각으로 나눈다', tag: 'Fiber' },
          {
            title: '덜 급하다고 알린다',
            tag: 'startTransition',
            text: '입력이 안 밀린다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '처음부터 덜 차리기',
    from: [4],
    rows: [
      {
        parts: [
          {
            title: '보이는 줄만 무대에 놓는다',
            tag: '가상 스크롤',
            text: '만 줄이 서른 줄로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '지시서를 쓰다 쓰러지면',
    rows: [
      {
        parts: [
          {
            title: '그 구역만 다른 화면으로',
            tag: '에러 바운더리',
            text: '단추를 누른 뒤의 오류는 못 잡는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
