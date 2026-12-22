import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '가게에 오기 전',
      rows: [
        [
          {
            id: 'cdn',
            title: '넓게 받아서 거른다',
            tag: 'CDN · DDoS 방어',
            text: '회선이 막히기 전에',
            tone: 'accent',
          },
        ],
        [{ id: 'q1', title: '너무 많이 오나?', tag: '요청 제한', ask: true }],
      ],
    },
    {
      title: '출입문',
      rows: [
        [
          {
            id: 'fw',
            title: '열어 둔 문인가?',
            tag: '방화벽',
            text: 'IP와 포트. 80·443만',
            ask: true,
          },
        ],
        [{ id: 'waf', title: '짐이 공격 모양인가?', tag: 'WAF', text: 'HTTP 내용까지', ask: true }],
      ],
    },
    {
      title: '가게 안',
      rows: [
        [
          {
            id: 'app',
            title: '주문을 받는다',
            tag: '애플리케이션',
            text: '그래도 입력 검증',
            tone: 'link',
          },
          { id: 'no', title: '돌려보낸다', tag: '차단', text: '너무 많으면 429', tone: 'accent' },
        ],
      ],
    },
    {
      title: '가짜 직원이 끼어들면',
      apart: true,
      rows: [
        [
          {
            id: 'mi',
            title: '길에서 엿보고 바꾼다',
            tag: '중간자 공격',
            text: '가짜 와이파이',
            tone: 'accent',
          },
        ],
        [{ id: 'tls', title: 'HTTPS인가?', tag: 'TLS', ask: true }],
        [
          { id: 'safe', title: '못 읽고, 바꾸면 티가 난다', tag: '암호화 · 인증서', tone: 'link' },
          { id: 'hsts', title: '다음부터 무조건 HTTPS', tag: 'HSTS', text: '첫 http 순간의 틈' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'cdn', to: 'q1' },
    { from: 'q1', to: 'fw', label: '아니다' },
    { from: 'q1', to: 'no', label: '그렇다' },
    { from: 'fw', to: 'waf', label: '맞다' },
    { from: 'fw', to: 'no', label: '아니다' },
    { from: 'waf', to: 'app', label: '아니다' },
    { from: 'waf', to: 'no', label: '그렇다' },
    { from: 'mi', to: 'tls' },
    { from: 'tls', to: 'safe', label: '그렇다' },
    { from: 'tls', to: 'hsts', label: '처음이 http면' },
  ],
};

const APART: IStage[] = [
  {
    title: '가짜 손님 폭주: DDoS',
    rows: [
      {
        parts: [
          { title: '도로를 막는다', tag: '대역폭' },
          { title: '줄만 선다', tag: 'SYN 플러드', text: 'SYN 쿠키로 막는다' },
          { title: '오래 걸리는 것만', tag: '무거운 요청', text: '캐시, 비용 제한' },
        ],
      },
    ],
  },
  {
    title: '직원이 들어가는 길',
    rows: [
      {
        parts: [
          { title: '잠긴 통로', tag: 'VPN', text: '관리 화면을 열어 두지 않는다' },
          { title: '안에서도 매번 확인', tag: '제로 트러스트', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
