import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '미리 만들어 둔 것이 있나',
    next: '없거나 기한이 지났으면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '저장해 둔 응답', tag: '브라우저 캐시', text: 'max-age 안이면 바로' },
          { title: '아직 그대로예요?', tag: 'ETag', text: 'If-None-Match' },
          { title: '그대로예요', tag: '304', text: '본문 없이', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '동네 분점',
    next: '분점에도 없으면 본점으로',
    rows: [
      {
        parts: [
          { title: '가까운 곳의 복사본', tag: 'CDN', text: '요리는 하지 않는다', tone: 'link' },
          { title: '옛 복사본 치우기', tag: '버전 붙인 파일 이름', text: '또는 퍼지' },
        ],
      },
    ],
  },
  {
    title: '안내 데스크',
    next: '한가한 주방을 고른다',
    rows: [
      {
        parts: [
          {
            title: '본점 입구에서 받는다',
            tag: '리버스 프록시',
            text: 'TLS 종료, 정적 파일',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '주방 고르기: 로드밸런서',
    rows: [
      {
        parts: [
          { title: '차례대로', tag: '라운드 로빈' },
          { title: '일이 적은 곳', tag: '최소 연결' },
          { title: '늘 같은 곳', tag: 'IP 해시' },
        ],
      },
      {
        parts: [
          { title: '쓰러진 주방은 뺀다', tag: '헬스 체크', tone: 'link' },
          { title: '주방 수를 늘린다', tag: '스케일 아웃' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '헷갈리는 이름',
    from: [1],
    rows: [
      {
        parts: [
          { title: '쓰기 전에 확인', tag: 'no-cache' },
          { title: '저장 금지', tag: 'no-store', tone: 'accent' },
          { title: '내 브라우저만', tag: 'private' },
        ],
      },
    ],
  },
  {
    title: '누구 편 대리인인가',
    from: [3],
    rows: [
      {
        parts: [
          { title: '손님 쪽 심부름꾼', tag: '프록시', text: '서버는 손님을 모른다' },
          { title: '식당 쪽 안내 데스크', tag: '리버스 프록시', text: '손님은 주방을 모른다' },
        ],
      },
    ],
  },
  {
    title: '어디까지 보고 나누나',
    from: [4],
    rows: [
      {
        parts: [
          { title: '봉투 겉면만', tag: 'L4', text: 'IP와 포트' },
          { title: '열어서 내용까지', tag: 'L7', text: '경로, 헤더, 쿠키' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
