import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '얼마나 맡기나',
    rows: [
      {
        parts: [
          { title: '주방 빌리기', tag: 'IaaS', text: '운영체제부터 나' },
          { title: '반조리', tag: 'PaaS', text: '코드만 나' },
          { title: '배달', tag: 'SaaS', text: '쓰기만 한다' },
        ],
      },
      {
        parts: [
          {
            title: '조각으로 사 먹기',
            tag: '서버리스',
            text: '쓴 만큼 낸다. 첫 요청은 콜드 스타트',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '끝까지 내 몫',
    rows: [
      {
        parts: [
          {
            title: '데이터와 권한',
            tag: '공동 책임 모델',
            text: '건물은 클라우드가, 안은 내가',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '운영까지 맡기기',
    rows: [
      {
        parts: [
          { title: 'DB를 대신 돌봐 준다', tag: '관리형 서비스', text: '백업, 업데이트, 복구' },
          { title: '파일 창고', tag: '객체 저장소', text: '서버 디스크에 두지 않는다' },
        ],
      },
    ],
  },
  {
    title: '어디에 둘까',
    rows: [
      {
        chain: true,
        parts: [
          { title: '손님과 가까운 지역', tag: '리전', text: '서울, 도쿄' },
          {
            title: '그 안의 떨어진 건물들',
            tag: '가용 영역',
            text: '둘 이상에 나눈다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '값이 새는 곳',
    rows: [
      {
        parts: [
          { title: '켜 두고 잊은 것', tag: '안 쓰는 자원' },
          { title: '밖으로 나가는 데이터', tag: '전송 비용' },
          { title: '미리 알기', tag: '예산 알림', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '열쇠를 적어 두지 않기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '서버가 그때그때 부탁한다', tag: 'IAM 역할' },
          {
            title: '몇 시간만 되는 출입증',
            tag: '임시 자격 증명',
            text: '코드에 비밀이 남지 않는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
