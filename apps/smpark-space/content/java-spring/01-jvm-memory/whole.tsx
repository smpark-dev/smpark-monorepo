import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '조리법을 옮기고 읽는다',
      rows: [
        [
          { id: 'src', title: '자바 코드', tag: '.java' },
          { id: 'bc', title: '표준 양식 조리법', tag: '바이트코드', text: '.class' },
          { id: 'jvm', title: '읽어서 만든다', tag: 'JVM', tone: 'link' },
        ],
        [{ id: 'hot', title: '자주 불리는 코드인가?', ask: true }],
        [
          { id: 'int', title: '한 줄씩 읽는다', tag: '인터프리터' },
          {
            id: 'jit',
            title: '기계어로 바꿔 둔다',
            tag: 'JIT',
            text: '갈수록 빨라진다',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '어디에 두나',
      rows: [
        [{ id: 'q', title: '객체인가?', text: '지역 변수는 도마에', ask: true }],
        [
          { id: 'st', title: '스레드마다 하나', tag: '스택', text: '변수와 참조' },
          { id: 'heap', title: '모두 함께', tag: '힙', text: '객체와 배열', tone: 'link' },
        ],
      ],
    },
    {
      title: '정리 담당: 세대별 GC',
      rows: [
        [{ id: 'eden', title: '새 객체의 자리', tag: '에덴', text: '영 영역' }],
        [{ id: 'root', title: '쪽지가 닿나?', tag: 'GC 루트에서 따라간다', ask: true }],
        [
          { id: 'del', title: '비운다', tag: '가비지 컬렉션' },
          { id: 'sv', title: '옆으로 옮긴다', tag: '서바이버' },
        ],
        [
          {
            id: 'old',
            title: '여러 번 살아남았다',
            tag: '올드 영역',
            text: '넓어서 오래 걸린다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'src', to: 'bc' },
    { from: 'bc', to: 'jvm' },
    { from: 'jvm', to: 'hot' },
    { from: 'hot', to: 'int', label: '아니다' },
    { from: 'hot', to: 'jit', label: '그렇다' },
    { from: 'int', to: 'q' },
    { from: 'jit', to: 'q' },
    { from: 'q', to: 'st', label: '아니다' },
    { from: 'q', to: 'heap', label: '그렇다' },
    { from: 'heap', to: 'eden' },
    { from: 'eden', to: 'root', label: '가득 차면' },
    { from: 'root', to: 'del', label: '안 닿는다' },
    { from: 'root', to: 'sv', label: '닿는다' },
    { from: 'sv', to: 'old' },
  ],
};

const APART: IStage[] = [
  {
    title: '치우는 동안',
    rows: [
      {
        parts: [
          { title: '모두 손을 멈춘다', tag: '스톱 더 월드', text: '응답이 튄다', tone: 'accent' },
          { title: '닿으면 못 치운다', tag: '메모리 누수', text: 'static 맵' },
        ],
      },
    ],
  },
  {
    title: '꽉 차면',
    rows: [
      {
        parts: [
          { title: '도마가 넘친다', tag: 'StackOverflowError' },
          { title: '창고가 찬다', tag: 'OutOfMemoryError' },
        ],
      },
      {
        parts: [
          {
            title: '한도를 넘어 리눅스가 죽인다',
            tag: '종료 코드 137',
            text: '자바 로그가 없다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: 'GC 고르기',
    rows: [
      {
        parts: [
          { title: '혼자', tag: 'Serial', text: '작은 컨테이너' },
          { title: '여럿이', tag: 'Parallel', text: '배치' },
          { title: '구역마다', tag: 'G1', text: '대부분', tone: 'link' },
        ],
      },
      { parts: [{ title: '동시에 치운다', tag: 'ZGC', text: '멈춤이 1ms 아래' }] },
    ],
  },
  {
    title: '힙이 아닌 곳',
    rows: [
      {
        parts: [
          { title: '클래스 정보', tag: '메타스페이스' },
          { title: '도구 묶음', tag: 'JDK', text: 'JRE + 컴파일러' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
