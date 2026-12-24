import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이사 온다',
      rows: [
        [
          {
            id: 'dh',
            title: '호수와 나갈 문을 받는다',
            tag: 'DHCP',
            text: 'IP, 게이트웨이, DNS를 빌린다',
            tone: 'link',
          },
        ],
        [{ id: 'me', title: '우리 집 호수', tag: '사설 IP', text: '192.168.0.5' }],
      ],
    },
    {
      title: '편지를 보낸다',
      rows: [
        [
          {
            id: 'q',
            title: '같은 동인가?',
            tag: '서브넷',
            text: '/24면 앞 24비트가 같은지',
            ask: true,
          },
        ],
        [
          { id: 'arp', title: '이름을 외쳐 찾는다', tag: 'ARP', text: 'MAC 주소' },
          { id: 'gw', title: '경비실로 간다', tag: '게이트웨이', text: '그 MAC 주소로 보낸다' },
        ],
        [
          { id: 'loc', title: '바로 전한다', tag: '같은 서브넷' },
          {
            id: 'nat',
            title: '보낸 주소를 바꾸고 적어 둔다',
            tag: 'NAT',
            text: '공인 IP + 새 포트',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '인터넷',
      rows: [
        [{ id: 'web', title: '웹 서버가 답장한다', tag: '공인 IP', text: '단지 주소로 보낸다' }],
      ],
    },
    {
      title: '바깥에서 먼저 오면',
      apart: true,
      rows: [
        [{ id: 'in', title: '장부에 적힌 줄이 있나?', tag: 'NAT 표', ask: true }],
        [
          { id: 'dr', title: '막힌다', tag: '기본 동작', tone: 'accent' },
          { id: 'pf', title: '미리 정한 집으로', tag: '포트 포워딩', text: '또는 터널' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'dh', to: 'me' },
    { from: 'me', to: 'q' },
    { from: 'q', to: 'arp', label: '같다' },
    { from: 'q', to: 'gw', label: '다르다' },
    { from: 'arp', to: 'loc' },
    { from: 'gw', to: 'nat' },
    { from: 'nat', to: 'web' },
    { from: 'web', to: 'me', label: '장부를 보고 돌려준다', back: true, side: 'left' },
    { from: 'in', to: 'dr', label: '없다' },
    { from: 'in', to: 'pf', label: '미리 열어 뒀다' },
  ],
};

const APART: IStage[] = [
  {
    title: '주소가 모자라다',
    rows: [
      {
        parts: [
          { title: '나눠 쓴다', tag: '사설 IP + NAT', text: 'IPv4는 약 43억 개' },
          { title: '늘린다', tag: 'IPv6', text: '128비트', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '동 나누기: CIDR',
    rows: [
      {
        parts: [
          { title: '뒤 숫자가 클수록 작다', tag: '/24', text: '256개' },
          { title: '큰 단지', tag: '/16', text: '65,536개' },
        ],
      },
    ],
  },
  {
    title: '클라우드에서',
    rows: [
      {
        parts: [
          { title: '열린 동', tag: '퍼블릭 서브넷', text: '로드밸런서' },
          { title: '닫힌 동', tag: '프라이빗 서브넷', text: '앱 서버, DB', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
