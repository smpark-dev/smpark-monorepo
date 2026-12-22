import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '새 조리법 내기',
    next: '자동 검사대로',
    rows: [{ parts: [{ title: '바꾼 코드를 올린다', tag: 'PR', text: '작게, 자주' }] }],
  },
  {
    title: '자동 검사대',
    next: '모두 통과하면 합친다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '빨리 끝나는 것부터', tag: '린트 · 타입 검사' },
          { title: '맛 확인', tag: '테스트' },
          { title: '조리 확인', tag: '빌드', tone: 'accent' },
        ],
      },
      {
        parts: [
          {
            title: '자주 합치고 매번 검사한다',
            tag: 'CI(지속적 통합)',
            text: '방금 합친 것이 범인이라 찾기 쉽다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '한 번만 포장하기',
    next: '같은 포장을 옮긴다',
    rows: [
      {
        parts: [
          {
            title: '커밋 번호를 붙인다',
            tag: '빌드 결과물',
            text: '환경마다 다른 값은 환경 변수로 나중에',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '손님상까지',
    rows: [
      {
        chain: true,
        parts: [
          { title: '직원 시식', tag: '스테이징' },
          { title: '낼까?', tag: 'CD' },
          { title: '손님상', tag: '운영', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '사람이 단추를 누른다', tag: '지속적 전달' },
          { title: '통과하면 저절로', tag: '지속적 배포' },
        ],
      },
      { parts: [{ title: '코드가 지나가는 이 길 전체', tag: '파이프라인' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '비밀 양념 지키기',
    from: [2, 4],
    rows: [
      {
        parts: [
          { title: '코드 밖에 따로', tag: '비밀값 관리', text: '짧게 쓰는 열쇠(OIDC)가 더 낫다' },
          { title: '확인 안 된 코드에는 열쇠가 없게', tag: 'PR 검사와 배포 분리', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
