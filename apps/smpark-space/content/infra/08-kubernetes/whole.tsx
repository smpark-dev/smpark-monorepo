import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '원하는 상태 적기',
      rows: [
        [
          {
            id: 'y',
            title: '이 앱은 늘 셋',
            tag: '선언형',
            text: '매니페스트 파일에 적는다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '계속 맞추기: 조정 루프',
      rows: [
        [
          {
            id: 'cmp',
            title: '지금 몇 개인가?',
            tag: '컨트롤러',
            text: '적은 것과 견준다',
            ask: true,
          },
        ],
        [
          { id: 'less', title: '모자란다', tag: '죽었거나 늘렸다' },
          { id: 'same', title: '딱 맞다', tag: '그대로' },
          { id: 'more', title: '넘친다', tag: '줄였다' },
        ],
        [
          { id: 'sch', title: '한가한 서버를 골라 띄운다', tag: '스케줄러', text: '자가 치유' },
          { id: 'del', title: '몇 개를 끈다', tag: '종료' },
        ],
        [{ id: 'pod', title: '방', tag: '파드', text: '주소가 늘 바뀐다', tone: 'link' }],
      ],
    },
    {
      title: '손님이 들어오는 길',
      apart: true,
      rows: [
        [
          { id: 'ing', title: '정문 안내 데스크', tag: '인그레스', text: '도메인, 경로' },
          { id: 'svc', title: '대표 전화번호', tag: '서비스', text: '바뀌지 않는 이름' },
          { id: 'p2', title: '준비된 방', tag: '파드', tone: 'accent' },
        ],
      ],
    },
    {
      title: '방에 묻는 두 가지',
      apart: true,
      rows: [
        [
          { id: 'lv', title: '살아 있나?', tag: 'liveness', ask: true },
          { id: 'rd', title: '받을 수 있나?', tag: 'readiness', ask: true },
        ],
        [
          { id: 'rs', title: '껐다 켠다', tag: '재시작', tone: 'accent' },
          { id: 'no', title: '손님만 안 보낸다', tag: '서비스에서 빼기' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'y', to: 'cmp' },
    { from: 'cmp', to: 'less' },
    { from: 'cmp', to: 'same' },
    { from: 'cmp', to: 'more' },
    { from: 'less', to: 'sch' },
    { from: 'more', to: 'del' },
    { from: 'sch', to: 'pod' },
    { from: 'del', to: 'pod' },
    { from: 'pod', to: 'cmp', label: '멈추지 않고 되풀이', back: true },
    { from: 'ing', to: 'svc' },
    { from: 'svc', to: 'p2' },
    { from: 'lv', to: 'rs', label: '아니다' },
    { from: 'rd', to: 'no', label: '아니다' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 맡나',
    rows: [
      {
        parts: [
          { title: '개수와 버전', tag: '디플로이먼트', text: '롤링 업데이트' },
          { title: '두뇌', tag: '컨트롤 플레인', text: 'etcd, 스케줄러' },
          { title: '방이 있는 건물', tag: '노드', text: 'kubelet' },
        ],
      },
    ],
  },
  {
    title: '밖에서 건네주는 것',
    rows: [
      {
        parts: [
          { title: '게시판', tag: 'ConfigMap', text: '설정값' },
          { title: '금고', tag: 'Secret', text: '권한을 좁힌다' },
        ],
      },
    ],
  },
  {
    title: '꼭 필요한가',
    rows: [
      {
        parts: [
          { title: '서버 한 대면', tag: 'Docker Compose', text: '단순하다' },
          { title: '여러 대, 여러 서비스면', tag: '관리형 쿠버네티스', text: 'EKS, GKE' },
        ],
      },
    ],
  },
  {
    title: '방 크기 적기',
    rows: [
      {
        parts: [
          { title: '자리를 잡아 둔다', tag: 'requests', text: '이 합을 보고 서버를 고른다' },
          { title: '넘지 못한다', tag: 'limits', text: 'CPU는 멈춰 세운다' },
          { title: '메모리를 넘으면', tag: 'OOMKilled', text: '껐다 켜진다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '다른 관리인들',
    rows: [
      {
        parts: [
          {
            title: '이름과 디스크가 정해진 방',
            tag: 'StatefulSet',
            text: 'DB, 카프카',
            tone: 'accent',
          },
          { title: '서버마다 하나씩', tag: 'DaemonSet', text: '로그 수집기' },
        ],
      },
      {
        parts: [
          { title: '끝나면 끝', tag: 'Job', text: 'DB 구조 바꾸기' },
          { title: '바쁘면 방을 늘린다', tag: 'HPA', text: 'requests에 견준 비율' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
