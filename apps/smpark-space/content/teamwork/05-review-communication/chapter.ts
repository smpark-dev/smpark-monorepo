import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const REVIEWER = {
  title: 'Google — How to do a code review',
  url: 'https://google.github.io/eng-practices/review/reviewer/',
};
const COMMENTS = {
  title: 'Google — How to write code review comments',
  url: 'https://google.github.io/eng-practices/review/reviewer/comments.html',
};
const SMALL = {
  title: 'Google — Small CLs',
  url: 'https://google.github.io/eng-practices/review/developer/small-cls.html',
};
const CONVENTIONAL = {
  title: 'Conventional Comments',
  url: 'https://conventionalcomments.org/',
};
const INCIDENT = {
  title: 'Google SRE — Managing Incidents',
  url: 'https://sre.google/sre-book/managing-incidents/',
};
const POSTMORTEM = {
  title: 'Google SRE — Postmortem Culture',
  url: 'https://sre.google/sre-book/postmortem-culture/',
};
const ESTIMATE = {
  title: 'Atlassian — Story points and estimation',
  url: 'https://www.atlassian.com/agile/project-management/estimation',
};

export const reviewCommunication: Chapter = {
  slug: 'review-communication',
  order: 5,
  title: '코드 리뷰와 일정·장애 소통 — 함께 산을 오르는 팀',
  summary: '리뷰를 주고받는 말, 의견이 다를 때, 늦어질 때 알리는 법, 장애가 났을 때의 순서',
  importance: 'frequent',
  goals: [
    '리뷰하기 좋은 PR을 만들고, 오해 없이 리뷰를 남길 수 있습니다.',
    '일정이 늦어질 때 언제 어떻게 말할지 알 수 있습니다.',
    '장애가 났을 때 할 일을 순서대로 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '4장(업무 용어)',
  Note,
  questions: [
    {
      id: 'review-focus',
      level: 'basic',
      frequent: true,
      question: '코드 리뷰를 왜 하고, 무엇을 중점으로 보나요?',
      answer: `합치기 전에 문제를 찾고, 코드를 아는 사람을 늘리고, 서로 배우기 위해서 합니다.

먼저 문제를 제대로 풀었는지와 구조가 알맞은지를 보고, 빠진 경우와 오류 처리, 보안, 테스트를 확인합니다. 읽는 사람이 이해하기 쉬운지도 봅니다. 띄어쓰기 같은 형식은 자동 도구에 맡깁니다. 완벽하지 않아도 전체적으로 코드가 나아진다면 승인하고, 사소한 의견은 막지 않는 의견으로 남깁니다.`,
      keywords: [
        '버그 찾기 + 지식 나누기',
        '설계부터',
        '빠진 경우·보안·테스트',
        '형식은 도구',
        '나아지면 승인',
      ],
      followUps: ['review-comment', 'small-pr'],
      sources: [REVIEWER],
    },
    {
      id: 'review-comment',
      level: 'practical',
      frequent: true,
      question: '리뷰 의견을 남길 때 어떤 점을 신경 쓰나요?',
      answer: `사람이 아니라 코드에 대해 말하고, 어떤 상황에서 왜 문제가 되는지 까닭을 함께 적습니다. 가능하면 대안을 제시하되 정하는 것은 작성자에게 맡깁니다.

꼭 고쳐야 하는 것, 제안, 사소한 것을 구분해 표시해 받는 사람이 무게를 알 수 있게 합니다. 잘된 점도 적고, 바로 볼 수 없으면 언제 볼지 알려 기다리지 않게 합니다.`,
      keywords: ['코드에 대해', '까닭과 상황', '중요도 표시', '대안', '응답 시간'],
      sources: [COMMENTS, CONVENTIONAL],
    },
    {
      id: 'small-pr',
      level: 'practical',
      question: 'PR은 왜 작게 나누고, 큰 기능은 어떻게 나누나요?',
      answer: `작은 PR은 빨리 꼼꼼하게 볼 수 있고, 문제가 생겼을 때 원인을 찾고 되돌리기 쉽습니다. 크면 대충 보게 되고 충돌도 늘어납니다.

정리하는 변경과 동작을 바꾸는 변경을 나누고, 데이터 준비, API, 화면처럼 차례로 합칠 수 있는 단위로 나눕니다. 다 만들기 전까지는 기능 플래그로 꺼 두면 미완성인 채로도 안전하게 합칠 수 있습니다. 하나하나가 합쳐져도 서비스가 정상으로 돌아야 합니다.`,
      keywords: ['빠르고 꼼꼼한 리뷰', '되돌리기 쉬움', '정리와 동작 변경 분리', '기능 플래그'],
      sources: [SMALL],
    },
    {
      id: 'disagreement',
      level: 'practical',
      frequent: true,
      must: true,
      question: '동료와 기술적인 의견이 다르면 어떻게 하나요?',
      answer: `상대가 어떤 상황을 걱정하는지 먼저 듣고, 이번 일에서 무엇이 더 중요한지 기준을 맞춥니다. 성능처럼 잴 수 있는 것은 재어 보고, 취향이라면 팀의 규칙을 따릅니다.

글로 여러 번 오가면 직접 이야기하고, 정한 내용과 까닭을 기록으로 남깁니다. 정해지지 않으면 되돌리기 쉬운 쪽으로 먼저 해 보거나 결정할 사람에게 양쪽 장단점을 정리해 가져갑니다. 정해진 뒤에는 제 의견이 아니어도 함께 따릅니다.`,
      keywords: ['걱정하는 상황 듣기', '기준 맞추기', '측정', '말로 풀고 기록', '정하면 따르기'],
      followUps: ['review-comment', 'schedule-slip'],
      sources: [REVIEWER],
    },
    {
      id: 'schedule-slip',
      level: 'practical',
      frequent: true,
      question: '일정이 늦어질 것 같으면 어떻게 하나요?',
      answer: `확실해질 때까지 기다리지 않고, 늦어질 수 있다고 알게 된 때에 바로 알립니다. 일찍 알수록 범위를 줄이거나 도움을 받거나 날짜를 바꿀 수 있기 때문입니다.

무엇 때문에 얼마나 늦어지는지, 고를 수 있는 방법과 제 추천을 함께 말합니다. 예를 들어 덜 중요한 기능을 빼고 제날짜에 내거나, 모두 넣고 며칠 뒤에 내는 방법을 제시합니다. 끝난 뒤에는 예상이 틀린 까닭을 보고 다음 추정에 반영합니다.`,
      keywords: ['알게 된 때 바로', '이유와 영향', '대안과 추천', '범위 조정', '다음 추정에 반영'],
      sources: [ESTIMATE],
    },
    {
      id: 'incident-steps',
      level: 'practical',
      frequent: true,
      question: '배포한 뒤 장애가 나면 어떤 순서로 대응하나요?',
      answer: `먼저 아는 만큼 바로 알립니다. 언제부터 무엇이 안 되는지, 지금 무엇을 하고 있는지, 다음에 언제 알릴지를 짧게 적습니다.

그다음 원인을 다 찾기 전이라도 롤백하거나 기능을 꺼서 피해를 멈춥니다. 큰 장애라면 지휘, 복구, 알림 역할을 나눕니다. 복구를 확인한 뒤 남겨 둔 로그와 지표로 원인을 찾아 제대로 고치고, 포스트모템에 다시 생기지 않게 할 일과 담당자, 날짜를 남깁니다.`,
      keywords: ['바로 알림', '복구 우선(롤백)', '역할 나누기', '원인은 그다음', '포스트모템'],
      followUps: ['blameless'],
      sources: [INCIDENT, POSTMORTEM],
    },
    {
      id: 'blameless',
      level: 'advanced',
      question: '비난하지 않는 포스트모템이란 무엇이고 왜 중요한가요?',
      answer: `누가 잘못했는지가 아니라, 당시 정보와 도구로 그 행동이 왜 자연스러웠고 왜 막지 못했는지를 살피는 방식입니다.

사람을 탓하면 다음부터 문제를 숨겨서 배울 기회가 사라지고, 조심하자는 다짐만 남습니다. 한 사람의 실수로 큰 사고가 날 수 있었던 구조를 찾으면 권한 제한, 확인 단계, 자동 검사처럼 실제로 바꿀 일이 나옵니다. 책임을 없애는 것이 아니라, 담당자와 기한이 있는 개선으로 책임을 지는 방법입니다.`,
      keywords: ['구조를 본다', '숨기지 않게', '다짐 대신 장치', '담당자와 기한'],
      sources: [POSTMORTEM],
    },
  ],
};
