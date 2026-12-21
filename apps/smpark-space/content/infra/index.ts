import { domainDns } from './01-domain-dns/chapter';
import { exposeServer } from './02-expose-server/chapter';
import { docker } from './03-docker/chapter';
import { ciCd } from './04-ci-cd/chapter';
import { zeroDowntime } from './05-zero-downtime/chapter';
import { scaling } from './06-scaling/chapter';
import { monitoring } from './07-monitoring/chapter';
import { kubernetes } from './08-kubernetes/chapter';
import { cloudBasics } from './09-cloud-basics/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  domainDns,
  exposeServer,
  docker,
  ciCd,
  zeroDowntime,
  scaling,
  monitoring,
  kubernetes,
  cloudBasics,
];

export const infra: Topic = {
  slug: 'infra',
  title: '배포·인프라',
  description:
    '만든 서비스를 인터넷에 올리고, 안정적으로 운영하는 방법. 도메인부터 컨테이너, 배포, 확장까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
