import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '열쇠를 화분 밑에서 치운다',
      rows: [
        [{ id: 'code', title: '코드에는 이름만', tag: '환경 변수', text: '.env는 .gitignore에' }],
        [
          {
            id: 'vault',
            title: '열쇠 보관함',
            tag: '비밀 관리 서비스',
            text: '암호화, 권한, 사용 기록',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '서버가 꺼내 쓴다',
      rows: [
        [
          {
            id: 'q',
            title: '꺼내도 되는 서버인가?',
            tag: 'IAM 역할',
            text: '비밀번호 대신 신원으로',
            ask: true,
          },
        ],
        [
          { id: 'ok', title: '필요한 것만 준다', tag: '최소 권한', tone: 'link' },
          { id: 'no', title: '거절한다', tag: '권한 없음' },
        ],
        [{ id: 'log', title: '누가 언제 꺼냈나', tag: '감사 로그' }],
      ],
    },
    {
      title: '열쇠가 샌 것 같다',
      rows: [
        [
          {
            id: 'rv',
            title: '먼저 못 쓰게 하고 새로 만든다',
            tag: '폐기 · 재발급',
            text: '기록 지우기보다 먼저',
            tone: 'accent',
          },
        ],
        [
          { id: 'use', title: '이상하게 쓰였나 본다', tag: '사용 기록' },
          {
            id: 'cl',
            title: '기록을 지우고 막는다',
            tag: '비밀값 탐지',
            text: 'gitleaks, push protection',
          },
        ],
      ],
    },
    {
      title: '데이터를 잠그는 열쇠: 봉투 암호화',
      apart: true,
      rows: [
        [
          {
            id: 'mk',
            title: '관리인만 쥔 열쇠',
            tag: 'KMS의 마스터 키',
            text: '밖으로 나오지 않는다',
            tone: 'accent',
          },
        ],
        [
          { id: 'dk', title: '서랍 열쇠', tag: '데이터 키', text: '잠그고 나면 버린다' },
          { id: 'lk', title: '잠긴 서랍 열쇠', tag: '암호화된 데이터 키' },
        ],
        [
          { id: 'dd', title: '잠긴 서랍', tag: '암호화된 데이터' },
          { id: 'st', title: '함께 저장', tag: 'DB', text: '털려도 못 연다', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'code', to: 'vault' },
    { from: 'vault', to: 'q' },
    { from: 'q', to: 'ok', label: '맞다' },
    { from: 'q', to: 'no', label: '아니다' },
    { from: 'ok', to: 'log' },
    { from: 'no', to: 'log' },
    { from: 'log', to: 'rv', label: '이상하면' },
    { from: 'rv', to: 'use' },
    { from: 'use', to: 'cl' },
    { from: 'rv', to: 'vault', label: '새 열쇠를 넣는다', back: true, side: 'left' },
    { from: 'mk', to: 'dk', label: '바로 쓸 것' },
    { from: 'mk', to: 'lk', label: '잠가서' },
    { from: 'dk', to: 'dd' },
    { from: 'lk', to: 'st' },
    { from: 'dd', to: 'st' },
  ],
};

const APART: IStage[] = [
  {
    title: '끊기지 않고 바꾸기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '새 키를 더한다', tag: '둘 다 받는다' },
          { title: '새 키로 옮긴다', tag: '키 교체' },
          { title: '옛 키를 버린다', tag: '폐기', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '두면 안 되는 곳',
    rows: [
      {
        parts: [
          { title: '저장소, 이미지', tag: '커밋 기록' },
          { title: '브라우저로 가는 코드', tag: 'NEXT_PUBLIC_' },
          { title: '로그, 채팅', tag: '오래 남는다' },
        ],
      },
    ],
  },
  {
    title: '데이터의 두 상태',
    rows: [
      {
        parts: [
          { title: '오가는 중', tag: '전송 중 암호화', text: 'TLS' },
          { title: '놓여 있는 중', tag: '저장 중 암호화', text: '접속한 사람에게는 보인다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
