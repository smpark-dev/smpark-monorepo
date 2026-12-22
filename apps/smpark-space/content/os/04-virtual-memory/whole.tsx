import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '팀마다 자기 방 목록',
    next: '프런트가 장부를 본다',
    rows: [
      {
        parts: [
          { title: '팀', tag: '프로세스' },
          { title: '1호, 2호…', tag: '가상 메모리', text: '남의 방은 열 수 없다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '실제 방 찾기',
    next: '장부에 “방에 없음”이면',
    rows: [
      {
        parts: [
          {
            title: '방을 모두 같은 크기로',
            tag: '페이징',
            text: '페이지(목록) ↔ 프레임(실제)',
            tone: 'link',
          },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '최근 메모', tag: 'TLB', text: '있으면 바로' },
          { title: '장부', tag: '페이지 테이블', text: '없으면 여기서' },
          { title: '실제 객실', tag: '물리 메모리', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '짐 올려 오기',
    next: '빈방이 없으면',
    rows: [
      {
        chain: true,
        parts: [
          { title: 'CPU가 멈춘다', tag: '페이지 폴트', tone: 'accent' },
          { title: '가져온다', tag: '운영체제', text: '디스크에서 읽는다' },
          { title: '장부를 고친다', text: '멈춘 데서 이어 간다' },
        ],
      },
    ],
  },
  {
    title: '누구 짐을 내릴까',
    next: '메모리가 너무 모자라면',
    rows: [
      {
        parts: [
          { title: '가장 오래 안 쓴 것', tag: 'LRU', tone: 'accent' },
          { title: '지하 창고', tag: '스왑', text: '내려 둔 짐이 있는 디스크' },
        ],
      },
    ],
  },
  {
    title: '짐만 나르다 끝난다',
    rows: [
      {
        parts: [
          {
            title: '할 일이 멈춘다',
            tag: '스래싱',
            text: '프로그램을 줄이거나 메모리를 늘린다',
            tone: 'accent',
          },
          { title: '바닥나면', tag: 'OOM', text: '하나를 강제로 끝낸다' },
        ],
      },
      {
        parts: [
          { title: '계속 늘기만 한다면', tag: '메모리 누수', text: '놓아주지 않는 것을 찾는다' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '자리를 나누는 두 방법',
    from: [1],
    rows: [
      {
        parts: [
          { title: '같은 크기', tag: '페이징', text: '칸 안이 조금 남는다(내부 단편화)' },
          { title: '쓰임새대로', tag: '세그멘테이션', text: '빈자리가 흩어진다(외부 단편화)' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
