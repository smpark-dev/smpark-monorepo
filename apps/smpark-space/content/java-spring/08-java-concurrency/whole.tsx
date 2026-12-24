import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '함께 쓰는 값인가',
      rows: [
        [{ id: 'q1', title: '여러 스레드가 고치나?', tag: '공유 변수', ask: true }],
        [
          { id: 'safe', title: '걱정 없다', tag: '지역 변수, 불변 객체', tone: 'link' },
          { id: 'q2', title: '여러 서버인가?', ask: true },
        ],
        [
          {
            id: 'dbl',
            title: 'DB나 Redis에서 막는다',
            tag: 'JVM 잠금은 안 통한다',
            tone: 'accent',
          },
          { id: 'q3', title: '여러 걸음인가?', tag: '보고 고치기', ask: true },
        ],
      ],
    },
    {
      title: '한 서버 안',
      rows: [
        [
          { id: 'one', title: '최신 값만 보이면 된다', tag: 'volatile', text: '가시성' },
          { id: 'lk', title: '셈 하나인가?', ask: true },
        ],
        [
          { id: 'at', title: '비교하고 바꾼다', tag: 'AtomicInteger', text: 'CAS' },
          {
            id: 'sy',
            title: '한 명씩 들어간다',
            tag: 'synchronized',
            text: 'ReentrantLock, 임계 구역',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '스레드 풀이 일을 받는 순서',
      apart: true,
      rows: [
        [{ id: 'p1', title: '기본 인원이 남았나?', tag: 'corePoolSize', ask: true }],
        [
          { id: 'p2', title: '맡는다' },
          { id: 'p3', title: '줄에 자리가 있나?', tag: '큐', ask: true },
        ],
        [
          { id: 'p4', title: '줄을 선다' },
          { id: 'p5', title: '더 뽑을 수 있나?', tag: 'maximumPoolSize', ask: true },
        ],
        [
          { id: 'p6', title: '새로 뽑는다' },
          { id: 'p7', title: '거절한다', tag: 'RejectedExecution', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'safe', label: '아니다' },
    { from: 'q1', to: 'q2', label: '그렇다' },
    { from: 'q2', to: 'dbl', label: '그렇다' },
    { from: 'q2', to: 'q3', label: '아니다' },
    { from: 'q3', to: 'one', label: '아니다' },
    { from: 'q3', to: 'lk', label: '그렇다' },
    { from: 'lk', to: 'at', label: '그렇다' },
    { from: 'lk', to: 'sy', label: '아니다' },
    { from: 'p1', to: 'p2', label: '남았다' },
    { from: 'p1', to: 'p3', label: '없다' },
    { from: 'p3', to: 'p4', label: '있다' },
    { from: 'p3', to: 'p5', label: '꽉 찼다' },
    { from: 'p5', to: 'p6', label: '있다' },
    { from: 'p5', to: 'p7', label: '없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '기다림을 싸게',
    rows: [
      {
        parts: [
          {
            title: '기다릴 때 놓아준다',
            tag: '가상 스레드',
            text: '풀에 담지 않는다',
            tone: 'link',
          },
          { title: '동시 수를 정한다', tag: '세마포어' },
        ],
      },
    ],
  },
  {
    title: '맵을 함께 쓸 때',
    rows: [
      {
        parts: [
          { title: '칸마다 잠근다', tag: 'ConcurrentHashMap' },
          { title: '확인과 넣기를 한 번에', tag: 'computeIfAbsent' },
        ],
      },
    ],
  },
  {
    title: '스레드마다 따로',
    rows: [
      {
        parts: [
          { title: '개인 사물함', tag: 'ThreadLocal', text: 'finally에서 비운다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '동시에 시키고 모은다',
    rows: [
      {
        parts: [
          { title: '풀을 꼭 넘긴다', tag: 'CompletableFuture' },
          { title: '서로 기다리면', tag: '교착 상태', text: '스레드 덤프로 찾는다' },
        ],
      },
    ],
  },
  {
    title: '자바가 약속하는 순서',
    rows: [
      {
        parts: [
          {
            title: '앞에서 쓴 것은 뒤에서 보인다',
            tag: 'happens-before',
            text: '잠금, volatile, start와 join',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
