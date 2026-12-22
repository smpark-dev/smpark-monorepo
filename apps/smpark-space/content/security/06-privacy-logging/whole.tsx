import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '모으기 전에',
      rows: [
        [{ id: 'q1', title: '정말 필요한가?', tag: '최소 수집', ask: true }],
        [
          { id: 'no', title: '모으지 않는다', text: '새어 나갈 수도 없다', tone: 'accent' },
          { id: 'q2', title: '직접 가져야 하나?', tag: '개인정보', ask: true },
        ],
        [
          { id: 'tok', title: '대신 맡긴다', tag: '결제 대행사 토큰', text: '카드 번호' },
          { id: 'enc', title: '잠가서 둔다', tag: '암호화', text: '보관 기간을 정한다' },
        ],
      ],
    },
    {
      title: '볼 때마다',
      rows: [
        [{ id: 'who', title: '맡은 사람인가?', tag: '접근 제어', ask: true }],
        [
          {
            id: 'mask',
            title: '가려서 보여 준다',
            tag: '마스킹',
            text: '010-****-5678',
            tone: 'link',
          },
          { id: 'deny', title: '거절한다', tag: '403' },
        ],
        [
          {
            id: 'aud',
            title: '누가 언제 무엇을',
            tag: '감사 로그',
            text: '따로, 고칠 수 없게',
            tone: 'accent',
          },
        ],
        [
          {
            id: 'odd',
            title: '평소와 다른가?',
            tag: '알림 규칙',
            text: '로그인 실패, 403, 대량 조회',
            ask: true,
          },
        ],
        [
          {
            id: 'act',
            title: '막고 범위를 본다',
            tag: '사고 대응',
            text: '알리고, 고친다',
            tone: 'accent',
          },
          { id: 'del', title: '기간이 지나면 지운다', tag: '파기' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q1', to: 'no', label: '아니다' },
    { from: 'q1', to: 'q2', label: '그렇다' },
    { from: 'q2', to: 'tok', label: '아니다' },
    { from: 'q2', to: 'enc', label: '그렇다' },
    { from: 'enc', to: 'who' },
    { from: 'who', to: 'mask', label: '맞다' },
    { from: 'who', to: 'deny', label: '아니다' },
    { from: 'mask', to: 'aud' },
    { from: 'deny', to: 'aud' },
    { from: 'aud', to: 'odd' },
    { from: 'odd', to: 'act', label: '그렇다' },
    { from: 'odd', to: 'del', label: '아니다' },
  ],
};

const APART: IStage[] = [
  {
    title: '로그에 무엇을 적나',
    rows: [
      {
        parts: [
          { title: '남긴다', tag: '로그인, 권한 변경, 조회', text: '시각은 UTC' },
          {
            title: '남기지 않는다',
            tag: '비밀번호, 토큰',
            text: '요청을 통째로 찍지 않는다. redact',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '알아볼 수 없게 바꾸기',
    rows: [
      {
        parts: [
          { title: '되돌릴 수 있다', tag: '가명 처리', text: '여전히 개인정보' },
          { title: '되돌릴 수 없다', tag: '익명 처리', text: '칸을 합쳐도 모르게' },
        ],
      },
    ],
  },
  {
    title: '개발 환경',
    rows: [{ parts: [{ title: '운영 데이터를 복사하지 않는다', tag: '가짜 데이터' }] }],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
