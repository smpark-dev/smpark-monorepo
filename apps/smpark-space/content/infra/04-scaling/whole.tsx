import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '줄이 길어졌다',
    next: '여러 대로 늘리려면',
    rows: [
      {
        parts: [
          {
            title: '더 빠른 한 대',
            tag: '스케일 업',
            text: '쉽다. 한계가 있고 꺼지면 모두 멈춘다',
          },
          { title: '여러 대', tag: '스케일 아웃', text: '고장에 강하다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '어느 계산대든 되게 만들기',
    next: '이제 자동으로 늘릴 수 있다',
    rows: [
      {
        parts: [
          { title: '안내 직원', tag: '로드 밸런서', text: '손님을 나눈다', tone: 'link' },
          { title: '손님을 기억하지 않는다', tag: '무상태', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '로그인 세션은', tag: 'Redis' },
          { title: '올린 사진은', tag: '객체 저장소' },
        ],
      },
    ],
  },
  {
    title: '알아서 늘리고 줄이기',
    next: '늘렸더니 다음 줄이 생긴다',
    rows: [
      {
        parts: [
          {
            title: '최소·최대·기준',
            tag: '오토스케일링',
            text: 'CPU만 보지 말고 요청 수, 밀린 작업도',
            tone: 'accent',
          },
          { title: '켜지는 데 시간이 든다', tag: '콜드 스타트', text: '행사 전에는 미리' },
        ],
      },
    ],
  },
  {
    title: '하나뿐인 창고 DB: 차례로 푼다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '묻는 법 고치기', tag: '인덱스' },
          { title: '덜 묻기', tag: '캐시' },
          { title: '문 관리', tag: '연결 풀러' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '읽기 나누기', tag: '읽기 복제본', text: '조금 늦을 수 있다' },
          { title: '마지막에', tag: '샤딩', text: '되돌리기 어렵다' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '갑자기 10배가 몰리면',
    from: [1, 4],
    rows: [
      {
        parts: [
          { title: '어디가 막혔나 먼저 본다', tag: '병목 찾기', tone: 'accent' },
          { title: '받을 만큼만 받는다', tag: '요청 제한 · 대기열' },
        ],
      },
      {
        parts: [
          { title: '화면 파일은 가까운 데서', tag: 'CDN' },
          { title: '안 급한 일은 나중에', tag: '메시지 큐' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
