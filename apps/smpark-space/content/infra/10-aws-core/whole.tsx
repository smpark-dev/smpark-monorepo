import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '인터넷',
      rows: [
        [{ id: 'user', title: '손님이 온다', tag: 'DNS (Route 53)', tone: 'link' }],
        [{ id: 'igw', title: '정문을 지난다', tag: '인터넷 게이트웨이' }],
      ],
    },
    {
      title: 'VPC 바깥 구역: 퍼블릭 서브넷',
      rows: [
        [null, { id: 'alb', title: '손님을 나눠 보낸다', tag: '로드밸런서', text: '443번만 연다' }],
        [
          { id: 'nat', title: '나가는 문', tag: 'NAT 게이트웨이', text: '밖에서는 못 들어온다' },
          null,
        ],
      ],
    },
    {
      title: 'VPC 안쪽 구역: 프라이빗 서브넷',
      rows: [
        [{ id: 'app', title: '사무실 여러 칸', tag: 'EC2', text: '가용 영역마다 나눠 둔다' }],
        [
          { id: 'sb', title: '대기 서기', tag: '다중 AZ', text: '고장 나면 이어받는다' },
          { id: 'db', title: '기록실', tag: 'RDS', text: '앱 서버만 들어온다', tone: 'accent' },
        ],
      ],
    },
    {
      title: '담장 밖의 창고',
      rows: [
        [{ id: 's3', title: '파일을 맡긴다', tag: 'S3', text: '버킷은 비공개', tone: 'link' }],
      ],
    },
    {
      title: '해도 되는 일인가: IAM',
      apart: true,
      rows: [
        [
          {
            id: 'who',
            title: '누가 부탁하나',
            tag: '역할, 사용자',
            text: '배포 도구는 OIDC로 잠깐 빌린다',
          },
        ],
        [{ id: 'deny', title: '거절이 적혀 있나?', tag: '정책', ask: true }],
        [
          { id: 'no', title: '거절', text: '적지 않은 것도 거절', tone: 'accent' },
          { id: 'allow', title: '허용이 적혀 있나?', ask: true },
        ],
        [{ id: 'ok', title: '허용', tag: '최소 권한', tone: 'link' }],
      ],
    },
    {
      title: '큰 파일 올리기',
      apart: true,
      rows: [
        [
          { id: 'u1', title: '입장권을 준다', tag: '미리 서명한 URL' },
          { id: 'u2', title: '브라우저가 직접 넣는다', tag: 'S3' },
          { id: 'u3', title: '크기와 종류를 본다', tag: '올린 뒤 검사', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'user', to: 'igw' },
    { from: 'igw', to: 'alb' },
    { from: 'alb', to: 'app' },
    { from: 'app', to: 'db' },
    { from: 'db', to: 'sb', label: '함께 저장' },
    { from: 'app', to: 'nat', label: '밖에 볼일', back: true, side: 'left' },
    { from: 'nat', to: 'igw', label: '나간다', back: true, side: 'left' },
    { from: 'app', to: 's3', label: '전용 통로' },
    { from: 'who', to: 'deny' },
    { from: 'deny', to: 'no', label: '있다' },
    { from: 'deny', to: 'allow', label: '없다' },
    { from: 'allow', to: 'no', label: '없다' },
    { from: 'allow', to: 'ok', label: '있다' },
    { from: 'u1', to: 'u2' },
    { from: 'u2', to: 'u3' },
  ],
};

const APART: IStage[] = [
  {
    title: '경비원 두 명',
    rows: [
      {
        parts: [
          { title: '방 앞에서', tag: '보안 그룹', text: '허용만, 기억한다' },
          {
            title: '구역 입구에서',
            tag: '네트워크 ACL',
            text: '거절도, 기억 못 한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '사본 두 가지',
    rows: [
      {
        parts: [
          { title: '안 멈추기', tag: '다중 AZ', text: '동기' },
          { title: '나눠 읽기', tag: '읽기 복제본', text: '비동기', tone: 'accent' },
          { title: '되돌리기', tag: '백업', text: '사본과 다르다' },
        ],
      },
    ],
  },
  {
    title: '언제든 버리는 사무실',
    rows: [
      {
        parts: [
          { title: '서버의 틀', tag: 'AMI' },
          { title: '남는 디스크', tag: 'EBS' },
          { title: '멈추면 지워진다', tag: '인스턴스 스토어', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '창고로 가는 전용 통로',
    rows: [
      {
        parts: [
          {
            title: 'NAT를 거치지 않는다',
            tag: '게이트웨이 엔드포인트',
            text: 'S3는 추가 요금이 없다',
          },
          { title: '그림을 보여 줄 때', tag: 'CDN', text: '창고 문은 닫아 둔다' },
        ],
      },
    ],
  },
  {
    title: '창고에 직접 넣게 할 때',
    rows: [
      {
        parts: [
          { title: '우리 화면을 받아 준다', tag: '버킷 CORS', text: '없으면 브라우저가 막는다' },
          {
            title: '크기를 먼저 막는다',
            tag: '서명한 POST',
            text: 'content-length-range',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
