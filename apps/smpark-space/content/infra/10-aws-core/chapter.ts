import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const DOCS = 'https://docs.aws.amazon.com';
const VPC = {
  title: 'AWS — Amazon VPC란 무엇인가',
  url: `${DOCS}/vpc/latest/userguide/what-is-amazon-vpc.html`,
};
const NAT_GATEWAY = {
  title: 'AWS — NAT gateways',
  url: `${DOCS}/vpc/latest/userguide/vpc-nat-gateway.html`,
};
const SECURITY_GROUP = {
  title: 'AWS — Security groups',
  url: `${DOCS}/vpc/latest/userguide/vpc-security-groups.html`,
};
const VPC_SECURITY = {
  title: 'AWS — VPC 인프라 보안(보안 그룹과 네트워크 ACL)',
  url: `${DOCS}/vpc/latest/userguide/infrastructure-security.html`,
};
const GATEWAY_ENDPOINT = {
  title: 'AWS — Gateway endpoints',
  url: `${DOCS}/vpc/latest/privatelink/gateway-endpoints.html`,
};
const EC2 = {
  title: 'AWS — Amazon EC2란 무엇인가',
  url: `${DOCS}/AWSEC2/latest/UserGuide/concepts.html`,
};
const MULTI_AZ = {
  title: 'AWS — RDS 다중 AZ 배포',
  url: `${DOCS}/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html`,
};
const READ_REPLICA = {
  title: 'AWS — RDS 읽기 전용 복제본',
  url: `${DOCS}/AmazonRDS/latest/UserGuide/USER_ReadRepl.html`,
};
const PRESIGNED = {
  title: 'AWS — S3 미리 서명된 URL',
  url: `${DOCS}/AmazonS3/latest/userguide/using-presigned-url.html`,
};
const BLOCK_PUBLIC = {
  title: 'AWS — S3 퍼블릭 액세스 차단',
  url: `${DOCS}/AmazonS3/latest/userguide/access-control-block-public-access.html`,
};
const IAM_BEST = {
  title: 'AWS — IAM 보안 모범 사례',
  url: `${DOCS}/IAM/latest/UserGuide/best-practices.html`,
};
const IAM_ROLES = {
  title: 'AWS — IAM 역할',
  url: `${DOCS}/IAM/latest/UserGuide/id_roles.html`,
};
const IAM_EVALUATION = {
  title: 'AWS — 정책 평가 로직',
  url: `${DOCS}/IAM/latest/UserGuide/reference_policies_evaluation-logic.html`,
};

export const awsCore: Chapter = {
  slug: 'aws-core',
  order: 10,
  title: 'AWS 핵심 서비스 — 회사 사옥 짓기',
  summary:
    'VPC와 퍼블릭·프라이빗 서브넷, 보안 그룹, EC2, RDS의 다중 AZ와 읽기 복제본, S3와 미리 서명한 URL, IAM 역할',
  importance: 'frequent',
  goals: [
    '웹 서비스 하나를 AWS에 올린 구성을 그려 가며 설명할 수 있습니다.',
    '다중 AZ와 읽기 복제본, 보안 그룹과 네트워크 ACL의 차이를 말할 수 있습니다.',
    '액세스 키 대신 역할을 쓰는 까닭과 S3를 안전하게 여는 방법을 설명할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '4장(확장), 9장(클라우드 기초), 네트워크 11장(서브넷)',
  Note,
  deep: {
    summary:
      '기억하는 경비원과 못 하는 경비원을 나란히 세우고, 입장권을 고쳐 써 보며 어디서 막히는지 봤습니다.',
    minutes: 7,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'public-private-subnet',
      level: 'basic',
      frequent: true,
      question: '퍼블릭 서브넷과 프라이빗 서브넷은 어떻게 다르고, 무엇을 어디에 두나요?',
      answer: `라우팅 테이블에 인터넷 게이트웨이로 가는 길이 있으면 퍼블릭 서브넷, 없으면 프라이빗 서브넷입니다. 인터넷 손님을 직접 맞는 로드밸런서와 NAT 게이트웨이는 퍼블릭에, 앱 서버와 DB는 프라이빗에 둡니다.

그러면 DB는 설정을 실수해도 인터넷에서 닿을 길 자체가 없습니다. 프라이빗 서버가 패키지를 받거나 외부 API를 부를 때는 NAT 게이트웨이를 거쳐 나가고, 밖에서 먼저 연결을 시작할 수는 없습니다. 서브넷은 가용 영역 하나에 속하므로 장애에 대비하려면 영역마다 짝을 맞춰 만듭니다.`,
      keywords: [
        '라우팅 테이블',
        '인터넷 게이트웨이',
        '로드밸런서는 퍼블릭, 앱과 DB는 프라이빗',
        'NAT 게이트웨이',
        '가용 영역마다',
      ],
      followUps: ['sg-vs-nacl', 'nat-cost'],
      sources: [VPC, NAT_GATEWAY],
    },
    {
      id: 'iam-role-vs-key',
      level: 'practical',
      frequent: true,
      question: 'EC2의 앱이 S3를 써야 합니다. 액세스 키와 IAM 역할 가운데 무엇을 쓰나요?',
      answer: `IAM 역할을 씁니다. 역할을 EC2에 붙이면 AWS가 짧은 시간만 쓸 수 있는 자격 증명을 주고 자동으로 바꿔 주며, SDK가 알아서 가져다 씁니다. 코드나 환경 변수에 저장할 열쇠가 없으니 새어 나갈 것도 없습니다.

액세스 키는 바꾸거나 지울 때까지 계속 쓸 수 있어, 저장소나 로그로 새면 피해가 큽니다. 역할의 정책은 필요한 버킷과 동작만 허용합니다. 정책은 적지 않은 것을 거절하고, 명시한 거절은 허용보다 우선합니다. AWS 밖에서 도는 배포 도구도 OIDC로 역할을 빌리면 키를 저장하지 않아도 됩니다.`,
      keywords: [
        '임시 자격 증명',
        '자동 교체',
        '저장할 키가 없음',
        '최소 권한 정책',
        '명시한 거절이 우선',
      ],
      sources: [IAM_BEST, IAM_ROLES, IAM_EVALUATION],
    },
    {
      id: 'multi-az-vs-replica',
      level: 'practical',
      frequent: true,
      question: 'RDS의 다중 AZ와 읽기 전용 복제본은 어떻게 다른가요?',
      answer: `다중 AZ는 가용성을 위한 것입니다. 다른 가용 영역의 대기 DB에 동기로 복사해 두고, 원본에 문제가 생기면 자동으로 넘깁니다. 읽기 복제본은 조회 부하를 나누기 위한 것입니다. 비동기로 복사하므로 방금 쓴 내용이 늦게 보일 수 있고, 장애가 나면 직접 승격해야 합니다.

대기 DB가 하나인 다중 AZ 인스턴스 배포에서는 대기 DB로 읽을 수 없지만, 대기 DB가 둘인 클러스터 배포에서는 읽을 수 있습니다. 둘 다 백업은 아닙니다. 실수로 지운 데이터는 사본에서도 지워지므로 자동 백업으로 원하는 시점까지 되살릴 수 있게 둡니다.`,
      keywords: [
        '가용성 vs 읽기 분산',
        '동기 vs 비동기',
        '자동 전환 vs 직접 승격',
        '클러스터 방식은 읽기 가능',
        '백업은 따로',
      ],
      sources: [MULTI_AZ, READ_REPLICA],
    },
    {
      id: 'presigned-upload',
      level: 'practical',
      question: '사용자가 큰 파일을 올리는 기능을 S3로 어떻게 만들겠습니까?',
      answer: `서버가 로그인과 권한을 확인하고 짧은 시간만 쓸 수 있는 미리 서명한 URL을 만들어 주면, 브라우저가 S3에 직접 올립니다. 파일이 서버를 지나지 않아 메모리와 연결을 차지하지 않습니다.

파일 이름은 사용자가 준 것을 쓰지 않고 서버가 정해 다른 사람의 파일을 덮어쓰지 못하게 합니다. URL은 가진 사람이면 누구나 쓸 수 있으므로 만료를 짧게 하고, 올라온 뒤 크기와 실제 형식을 다시 확인한 다음에 쓸 수 있게 표시합니다. 버킷은 비공개로 두고, 보여 줄 때는 CDN이나 읽기용 미리 서명한 URL을 씁니다.

우리 화면에서 다른 출처인 S3로 보내는 요청이라 버킷에 CORS 설정이 필요합니다. 올리기 전에 크기를 막으려면 PUT 대신 미리 서명한 POST에 content-length-range 조건을 넣습니다. 아주 큰 파일은 여러 조각으로 나눠 올리는 멀티파트 업로드를 씁니다.`,
      keywords: [
        '미리 서명한 URL',
        '서버를 거치지 않음',
        '키는 서버가 정함',
        '짧은 만료·올린 뒤 검사',
        '버킷은 비공개',
        '버킷 CORS',
        'content-length-range',
      ],
      sources: [PRESIGNED, BLOCK_PUBLIC],
    },
    {
      id: 'aws-web-architecture',
      level: 'practical',
      question: '웹 서비스를 AWS에 올린다면 어떻게 구성하겠습니까?',
      answer: `두 가용 영역에 걸친 VPC를 만들고, 퍼블릭 서브넷에 로드밸런서, 프라이빗 서브넷에 앱 서버와 RDS를 둡니다. 로드밸런서가 HTTPS를 처리해 건강한 앱 서버로 나누고, 앱 서버는 오토스케일링으로 늘립니다. RDS는 다중 AZ로 두고, 파일은 S3에 두어 CDN으로 내보냅니다.

보안 그룹은 로드밸런서, 앱, DB 순서로 바로 앞의 그룹에서 온 것만 받게 이어 줍니다. 앱에는 필요한 권한만 있는 역할을 붙입니다. 다만 처음부터 모두 필요하지는 않으므로 트래픽과 멈춰도 되는 시간, 비용을 먼저 보고, 작게 시작해 병목이 보이는 곳부터 늘립니다.`,
      keywords: [
        '두 가용 영역',
        '로드밸런서 → 앱 → RDS',
        '보안 그룹 잇기',
        'S3와 CDN',
        '요구에 맞춰 작게 시작',
      ],
      followUps: ['public-private-subnet', 'multi-az-vs-replica'],
      sources: [VPC, EC2, MULTI_AZ],
    },
    {
      id: 'sg-vs-nacl',
      level: 'advanced',
      question: '보안 그룹과 네트워크 ACL은 어떻게 다른가요?',
      answer: `보안 그룹은 인스턴스(네트워크 인터페이스) 단위에 붙고 허용 규칙만 적습니다. 상태를 기억해, 들어온 요청을 허용하면 그 응답은 자동으로 나갑니다. 규칙의 출발지에 다른 보안 그룹을 적을 수 있어 서버 주소가 바뀌어도 고칠 것이 없습니다.

네트워크 ACL은 서브넷 단위에 붙고 허용과 거절을 모두 적으며, 번호가 작은 규칙부터 적용합니다. 상태를 기억하지 않으므로 응답이 나가는 임시 포트 범위도 열어야 합니다. 평소에는 보안 그룹을 주된 수단으로 쓰고, 특정 주소 대역을 막는 것처럼 거절이 필요할 때 ACL을 보조로 씁니다.`,
      keywords: [
        '인스턴스 vs 서브넷',
        '허용만 vs 허용과 거절',
        'stateful vs stateless',
        '임시 포트',
        '보안 그룹 참조',
      ],
      sources: [SECURITY_GROUP, VPC_SECURITY],
    },
    {
      id: 'nat-cost',
      level: 'advanced',
      question: 'NAT 게이트웨이 비용이 갑자기 늘었습니다. 어떻게 원인을 찾고 줄이나요?',
      answer: `NAT 게이트웨이는 켜 둔 시간과 지나간 데이터 양으로 요금이 나옵니다. 갑자기 늘었다면 데이터가 늘어난 것이므로, 지표로 언제부터인지 보고 VPC 흐름 로그로 어느 서버가 어디로 많이 보내는지 찾습니다.

흔한 원인은 프라이빗 서버가 S3에 백업이나 로그를 올리는 것입니다. S3와 DynamoDB는 추가 요금이 없는 게이트웨이 엔드포인트를 만들어 NAT를 거치지 않게 합니다. 컨테이너 이미지를 자주 내려받는 경우에는 이미지 크기를 줄이거나 인터페이스 엔드포인트의 요금과 비교합니다. 다른 가용 영역의 NAT를 쓰고 있다면 영역 사이 전송 요금도 붙으니 라우팅을 함께 확인합니다.`,
      keywords: [
        '시간 + 데이터 양 요금',
        '흐름 로그로 찾기',
        'S3 게이트웨이 엔드포인트',
        '이미지 내려받기',
        '영역 사이 전송 요금',
      ],
      sources: [NAT_GATEWAY, GATEWAY_ENDPOINT],
    },
  ],
};
