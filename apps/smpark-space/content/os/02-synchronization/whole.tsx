import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '가계부 사고: 두 스레드',
    next: '언제가 위험한지 찾는다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '둘 다 10만 원을 읽는다', tag: '읽기' },
          { title: '각자 1만 원을 더한다', tag: '더하기' },
          {
            title: '둘 다 11만 원을 적는다',
            tag: '쓰기',
            text: '1만 원이 사라졌다',
            tone: 'accent',
          },
        ],
      },
      { parts: [{ title: '순서에 따라 결과가 달라진다', tag: '경쟁 상태', tone: 'link' }] },
    ],
  },
  {
    title: '위험한 순간',
    next: '한 명씩 들어가게 한다',
    rows: [
      {
        parts: [
          { title: '읽고 고쳐 쓰는 동안', tag: '임계 구역', text: '짧을수록 좋다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '막는 세 가지 방법',
    rows: [
      {
        parts: [
          { title: '펜 하나', tag: '뮤텍스', text: '쥔 쪽만 놓을 수 있다', tone: 'accent' },
          { title: '남은 자리 세기', tag: '세마포어', text: '정한 수만큼. 신호로도 쓴다' },
        ],
      },
      {
        parts: [
          {
            title: '끼어들 틈이 없는 한 동작',
            tag: '원자적 연산',
            text: '간단한 셈이라면 이것부터',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '조건이 될 때까지 기다리기',
    from: [3],
    rows: [
      {
        parts: [
          { title: '자다가 알림을 받고 깬다', tag: '조건 변수', text: '깨어나면 조건을 다시 본다' },
        ],
      },
    ],
  },
  {
    title: '자물쇠의 대가',
    from: [3],
    rows: [
      {
        parts: [
          { title: '기다리는 시간', text: '임계 구역을 짧게' },
          { title: '서로 기다리다 멈춤', tag: '교착 상태', text: '3장에서' },
        ],
      },
    ],
  },
  {
    title: '다른 방법',
    rows: [
      {
        parts: [
          { title: '보는 사람은 여럿', tag: '읽기-쓰기 잠금', text: '고칠 때는 혼자' },
          { title: '그대로면 바꾼다', tag: 'CAS', text: '아니면 다시 한다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
