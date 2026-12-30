import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const experienceInterview: Chapter = {
  slug: 'experience-interview',
  order: 3,
  title: '경험과 프로젝트를 묻는 질문 — 여행 이야기하기',
  summary: '1분 자기소개, 프로젝트 설명, 가장 어려웠던 문제, 기술을 고른 이유, 모르는 질문, 역질문',
  importance: 'core',
  goals: [
    '1분 자기소개와 2분 프로젝트 설명을 내 이야기로 채울 수 있습니다.',
    '어려웠던 문제를 과정이 보이게 말할 수 있습니다.',
    '기술을 고른 까닭과 꼬리 질문을 미리 준비할 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '없음',
  Note,
  questions: [
    {
      id: 'self-introduction',
      level: 'basic',
      frequent: true,
      must: true,
      question: '1분 자기소개를 해 주세요.',
      answer: `세 부분으로 준비합니다. 먼저 지금 하는 일과 경력을 한 문장으로, 다음으로 가장 자신 있는 경험 하나를, 마지막으로 이 회사에서 그 경험을 어떻게 쓰고 싶은지를 말합니다.

예를 들면 이렇습니다. 주문 시스템을 맡아 온 백엔드 개발자입니다. 행사 때 재고가 어긋나던 문제를 풀며 동시성을 깊이 다뤘습니다. 예약이 몰리는 이 서비스에서 그 경험을 쓰고 싶어 지원했습니다.

여기서 꺼낸 말이 다음 질문이 되므로, 자세히 대답할 수 있는 것만 넣습니다.`,
      keywords: [
        '누구인가',
        '자신 있는 경험 하나',
        '지원한 이유',
        '다음 질문의 씨앗',
        '핵심어만 외우기',
      ],
      followUps: ['hardest-problem'],
      sources: [
        {
          title: 'MIT 진로 상담 — STAR로 답하기',
          url: 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/',
        },
      ],
    },
    {
      id: 'project-summary',
      level: 'basic',
      frequent: true,
      must: true,
      question: '가장 기억에 남는 프로젝트를 설명해 주세요.',
      answer: `누구의 어떤 불편을 풀려던 것이었는지부터 말합니다. 이어서 팀 인원과 내가 맡은 부분, 요청이 지나가는 큰 흐름, 가장 어려웠던 문제 하나, 달라진 결과 순으로 2분 안에 말합니다.

기술 이름을 나열하기보다 그 기술이 어느 문제 때문에 필요했는지를 붙여 말합니다.

결과는 되도록 숫자로 말하되, 재지 않았다면 솔직히 말하고 달라진 모습을 설명합니다. 구조를 그려 달라는 요청이 자주 이어지므로 상자 몇 개로 그리는 연습을 해 둡니다.`,
      keywords: ['누구의 불편', '내 몫', '요청의 흐름', '어려웠던 것 하나', '결과'],
      followUps: ['why-this-tech', 'ten-times'],
      sources: [
        {
          title: 'MIT 진로 상담 — STAR로 답하기',
          url: 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/',
        },
      ],
    },
    {
      id: 'hardest-problem',
      level: 'practical',
      frequent: true,
      must: true,
      question: '가장 어려웠던 문제와 해결한 과정을 말해 주세요.',
      answer: `상황과 맡은 일은 짧게 말하고, 내가 한 일을 가장 길게 말합니다. 원인을 어떻게 좁혔는지, 어떤 방법들을 견주었는지, 왜 그것을 골랐는지가 들어가야 합니다. 마지막에 결과와 그 뒤로 달라진 습관을 말합니다.

문제의 크기보다 과정을 보는 질문입니다. 작은 문제라도 로그를 보고, 가설을 세우고, 확인한 순서가 보이면 좋은 답입니다.

팀이 한 일과 내가 한 일을 구분해서 말합니다. 다른 방법은 왜 안 골랐는지, 다시 생기면 어떻게 알 수 있는지가 꼬리 질문으로 나옵니다.`,
      keywords: ['STAR', '원인을 좁힌 과정', '견준 방법', '고른 까닭', '팀과 나의 몫'],
      followUps: ['failure-experience'],
      sources: [
        {
          title: 'MIT 진로 상담 — STAR로 답하기',
          url: 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/',
        },
      ],
    },
    {
      id: 'why-this-tech',
      level: 'practical',
      frequent: true,
      must: true,
      question: '그 기술을 고른 이유는 무엇인가요?',
      answer: `풀려던 문제, 견주어 본 다른 방법, 고른 까닭, 그래서 포기한 것을 순서대로 말합니다. 예를 들어 같은 목록을 반복해 읽어 느렸고, DB 인덱스를 먼저 고쳤지만 부족해 캐시를 두었으며, 대신 잠깐 옛 값이 보이는 것을 받아들였다고 말합니다.

내가 정하지 않은 기술이라면 그렇게 말하고, 지금 돌아보면 어떤 점이 맞았고 아쉬웠는지를 말합니다.

많이 써서, 익숙해서도 사실이라면 말할 수 있습니다. 다만 팀의 학습 비용이나 사람을 구하기 쉬운 점처럼 그것이 왜 이득이었는지까지 이어야 합니다.`,
      keywords: ['문제', '견준 방법', '고른 까닭', '포기한 것', '언제 바꿀지'],
      followUps: ['ten-times', 'unknown-question'],
      sources: [{ title: 'ADR — 결정을 기록하는 방법', url: 'https://adr.github.io/' }],
    },
    {
      id: 'failure-experience',
      level: 'practical',
      frequent: true,
      question: '실패한 경험이 있나요?',
      answer: `실제로 잘못 판단했던 일을 하나 말합니다. 무엇을 잘못 생각했는지, 어떤 영향이 있었는지, 어떻게 수습했는지, 그 뒤로 무엇을 다르게 하는지를 순서대로 말합니다.

예를 들어 운영 데이터 크기를 확인하지 않고 표를 바꾸다 잠금이 길어져 주문이 몇 분 멈췄고, 바로 취소한 뒤 그다음부터는 비슷한 크기의 데이터로 먼저 시간을 잰다고 말합니다.

장점을 단점처럼 포장하거나 남을 탓하는 답은 피합니다. 달라진 습관이 구체적일수록 좋습니다.`,
      keywords: ['진짜 실패', '내 판단의 잘못', '수습', '달라진 습관', '포장하지 않기'],
      sources: [
        {
          title: 'MIT 진로 상담 — STAR로 답하기',
          url: 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/',
        },
      ],
    },
    {
      id: 'ten-times',
      level: 'practical',
      frequent: true,
      question: '사용자가 열 배로 늘면 어디가 먼저 문제가 될까요?',
      answer: `지금 구조에서 가장 먼저 막힐 곳 하나를 근거와 함께 짚습니다. 보통 상태를 가진 DB가 먼저 막힙니다. 웹 서버는 상태가 없다면 대수를 늘릴 수 있기 때문입니다.

대응은 값싼 것부터 말합니다. 느린 쿼리와 인덱스를 고치고, 자주 읽는 것을 캐시하고, 읽기 복제본을 두고, 그래도 안 되면 데이터를 나눕니다. 바로 답할 필요가 없는 일은 큐로 넘깁니다.

무엇을 보고 그때를 알지도 말합니다. 응답 시간의 상위 백분위와 커넥션 풀 대기 같은 지표를 듭니다.`,
      keywords: ['막힐 곳 하나', 'DB가 먼저', '값싼 것부터', '큐로 미루기', '지표로 판단'],
      sources: [
        {
          title: 'AWS Well-Architected — 성능 효율',
          url: 'https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html',
        },
      ],
    },
    {
      id: 'unknown-question',
      level: 'basic',
      frequent: true,
      question: '모르는 질문을 받으면 어떻게 답하나요?',
      answer: `모른다고 먼저 말하고, 아는 것에서 짐작해 보고, 어떻게 확인할지를 말합니다. 짐작이라는 것을 분명히 밝혀야 틀려도 신뢰를 잃지 않습니다.

예를 들어 직접 써 보지는 않았지만 이름으로 보면 이런 역할일 것 같고, 제가 써 본 것과 비슷하다면 이 차이를 먼저 확인하겠다고 말합니다.

짐작도 어렵다면 짧게 모른다고 하고 넘어갑니다. 면접관은 어디까지 아는지 보려고 막힐 때까지 묻기도 하므로, 하나를 모른다고 끝난 것이 아닙니다.`,
      keywords: ['솔직하게', '아는 것에서 짐작', '확인할 방법', '짐작이라고 밝히기'],
      sources: [
        {
          title: 'GitLab 핸드북 — 면접 안내',
          url: 'https://handbook.gitlab.com/handbook/hiring/interviewing/',
        },
      ],
    },
    {
      id: 'questions-for-us',
      level: 'basic',
      frequent: true,
      question: '마지막으로 궁금한 점이 있나요?',
      answer: `함께 일하는 모습을 알 수 있는 질문을 서너 개 준비합니다. 첫 석 달에 맡을 일, 코드 리뷰와 배포를 하는 방식, 최근 장애를 정리한 방법, 팀이 지금 가장 풀고 싶은 문제가 좋습니다.

면접 중에 들은 이야기에서 이어 묻는 것이 가장 자연스럽습니다. 홈페이지에서 찾을 수 있는 것은 묻지 않습니다.

나에게도 회사를 고르는 시간입니다. 대답이 흐릿한 부분이 있다면 입사 뒤에 겪을 일의 단서가 됩니다.`,
      keywords: [
        '첫 석 달의 일',
        '리뷰와 배포',
        '장애를 다루는 법',
        '들은 이야기에서 잇기',
        '나도 고르는 시간',
      ],
      sources: [
        {
          title: 'GitLab 핸드북 — 면접 안내',
          url: 'https://handbook.gitlab.com/handbook/hiring/interviewing/',
        },
      ],
    },
  ],
};
