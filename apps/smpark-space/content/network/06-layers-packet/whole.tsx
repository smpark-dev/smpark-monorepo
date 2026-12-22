import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '물건 싸기: 보내는 집',
    next: '가까운 물류센터에 넘긴다',
    rows: [
      {
        parts: [
          { title: '보낼 물건', tag: '응용 계층', text: 'HTTP, DNS. 무엇을 주고받나' },
          { title: '상자와 호수', tag: '전송 계층', text: 'TCP, UDP. 포트 번호' },
        ],
      },
      {
        parts: [
          {
            title: '최종 주소',
            tag: '인터넷(네트워크) 계층',
            text: 'IP 주소. 끝까지 그대로',
            tone: 'link',
          },
          {
            title: '이번 구간 표',
            tag: '네트워크 접근(링크)',
            text: 'MAC 주소. 구간마다 바뀐다',
            tone: 'accent',
          },
        ],
      },
      { parts: [{ title: '겹겹이 싸는 것', tag: '캡슐화', text: '세그먼트 → 패킷 → 프레임' }] },
    ],
  },
  {
    title: '물류센터 지나가기',
    next: '받는 집에 닿으면',
    rows: [
      {
        parts: [
          { title: '건물 안 우편 담당', tag: '스위치', text: 'MAC 주소를 보고 전달' },
          { title: '물류센터', tag: '라우터', text: 'IP 주소를 보고 길을 고른다', tone: 'accent' },
        ],
      },
      {
        parts: [
          {
            title: '다음 장치가 누구인지 외쳐 묻는다',
            tag: 'ARP',
            text: 'IP 주소로 MAC 주소를 알아낸다',
          },
        ],
      },
    ],
  },
  {
    title: '바깥부터 뜯기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '구간 표', text: '링크' },
          { title: '최종 주소', text: '네트워크' },
          { title: '호수', text: '전송. 어느 프로그램인지', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '층을 세는 두 방법',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '설명용 지도',
            tag: 'OSI 7계층',
            text: '응용, 표현, 세션, 전송, 네트워크, 데이터 링크, 물리',
          },
          { title: '실제 인터넷', tag: 'TCP/IP 4계층', text: '응용, 전송, 인터넷, 네트워크 접근' },
        ],
      },
    ],
  },
  {
    title: '상자가 너무 크면',
    from: [2],
    rows: [
      {
        parts: [
          { title: '한 번에 실을 수 있는 크기', tag: 'MTU', text: '보통 1500바이트' },
          { title: '가운데서 쪼갠다', tag: '단편화', text: 'IPv6는 라우터가 쪼개지 않는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
