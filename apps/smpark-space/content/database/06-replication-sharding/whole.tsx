import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '있는 것부터 고치기',
    next: '그래도 모자라면',
    rows: [
      {
        parts: [
          { title: '느린 쿼리', tag: '인덱스' },
          { title: '읽기 줄이기', tag: '캐시' },
          { title: '큰 건물로', tag: '스케일 업' },
        ],
      },
    ],
  },
  {
    title: '장부의 사본 두기',
    next: '표 하나가 너무 커지면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '본소에서만 고친다', tag: '주 서버', text: '쓰기' },
          { title: '고친 기록을 보낸다', tag: 'WAL, binlog' },
          { title: '사본이 따라 적는다', tag: '복제본', text: '읽기', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '한 건물 안에서 나누기',
    next: '쓰기가 한 대를 넘으면',
    rows: [
      { parts: [{ title: '날짜별 서랍', tag: '파티셔닝', text: '오래된 서랍은 통째로 버린다' }] },
    ],
  },
  {
    title: '지역 등기소로 나누기',
    rows: [
      {
        parts: [
          {
            title: '여러 서버에 나눠 담는다',
            tag: '샤딩',
            text: '쓰기와 용량이 는다',
            tone: 'accent',
          },
          { title: '무엇으로 나눌까', tag: '샤드 키', text: '고르게, 한곳에서 끝나게' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '언제 됐다고 할까',
    from: [2],
    rows: [
      {
        parts: [
          { title: '적자마자', tag: '비동기 복제', text: '마지막 몇 줄을 잃을 수 있다' },
          { title: '사본도 받으면', tag: '동기 복제', text: '쓰기가 느리다' },
        ],
      },
    ],
  },
  {
    title: '방금 고쳤는데 옛 내용이',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '사본이 아직', tag: '복제 지연' },
          { title: '고친 직후에는', tag: '주 서버에서 읽기', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '본소가 죽으면',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '사본을 본소로', tag: '장애 조치' },
          {
            title: '옛 본소는 손 떼게',
            tag: '펜싱',
            text: '본소가 둘이 되지 않게',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '지역으로 나누면 잃는 것',
    from: [4],
    rows: [
      {
        parts: [
          { title: '여러 곳에 물어 합친다', tag: '샤드를 넘는 조인' },
          { title: '번호가 겹친다', tag: '전역 고유 id' },
          { title: '다시 나누기', tag: '리샤딩' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
