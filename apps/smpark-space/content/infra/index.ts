import { domainDns } from './01-domain-dns/chapter';
import { docker } from './02-docker/chapter';
import { ciCd } from './03-ci-cd/chapter';
import { scaling } from './04-scaling/chapter';
import { exposeServer } from './05-expose-server/chapter';
import { zeroDowntime } from './06-zero-downtime/chapter';
import { monitoring } from './07-monitoring/chapter';
import { kubernetes } from './08-kubernetes/chapter';
import { cloudBasics } from './09-cloud-basics/chapter';
import { awsCore } from './10-aws-core/chapter';
import { linuxBasics } from './11-linux-basics/chapter';
import { incidentResponse } from './12-incident-response/chapter';
import { iacGitops } from './13-iac-gitops/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  domainDns,
  docker,
  ciCd,
  scaling,
  exposeServer,
  zeroDowntime,
  monitoring,
  kubernetes,
  cloudBasics,
  awsCore,
  linuxBasics,
  incidentResponse,
  iacGitops,
];

export const infra: Topic = {
  slug: 'infra',
  title: '배포·인프라',
  description:
    '만든 서비스를 인터넷에 올리고, 안정적으로 운영하는 방법. 도메인부터 컨테이너, 배포, 확장, 리눅스까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
