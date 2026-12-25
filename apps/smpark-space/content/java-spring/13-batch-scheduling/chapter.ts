import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const batchScheduling: Chapter = {
  slug: 'batch-scheduling',
  order: 13,
  title: '배치와 예약 작업 — 밤에 도는 공장',
  summary:
    '청크 처리, 이어서 하기와 멱등성, 여러 서버에서 한 번만 돌리기, 안 돈 작업과 삼킨 오류 알아채기',
  importance: 'good',
  goals: [
    '백만 건을 처리하는 배치를 나눠 설계할 수 있습니다.',
    '서버가 여러 대일 때 예약 작업이 한 번만 돌게 할 수 있습니다.',
    '중간에 멈추거나 아예 안 돈 작업을 다루는 법을 말할 수 있습니다.',
  ],
  minutes: 18,
  prerequisites: '4장(프록시와 @Transactional). 백엔드 3장(동시성과 멱등성)을 함께 보면 좋습니다',
  Note,
  questions: [
    {
      id: 'chunk-why',
      level: 'basic',
      frequent: true,
      question: '백만 건을 처리하는 배치를 어떻게 만들겠습니까?',
      answer: `천 건쯤씩 끊어 읽고, 처리하고, 쓰고, 커밋하는 청크 방식으로 만듭니다. 한 트랜잭션으로 하면 고친 행이 끝까지 잠겨 사용자의 요청이 기다리고, 메모리가 부족해지며, 실패하면 전부 되돌아갑니다.

다음 묶음은 OFFSET 대신 마지막으로 처리한 id보다 큰 것을 읽습니다. 뒤로 가도 느려지지 않고, 처리하면서 조건에서 빠지는 행을 건너뛰는 문제도 없습니다.

처리한 위치를 같은 트랜잭션에 기록해 중간에 멈춰도 이어서 하고, 처리 건수와 걸린 시간을 남깁니다.`,
      keywords: [
        '청크 단위 커밋',
        '잠금과 메모리',
        '마지막 id부터',
        '진행 위치 기록',
        '건수와 시간',
      ],
      followUps: ['batch-restart'],
      sources: [
        {
          title: 'Spring — 청크 지향 처리',
          url: 'https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing.html',
        },
      ],
    },
    {
      id: 'scheduled-multi-server',
      level: 'basic',
      frequent: true,
      question: '서버가 세 대인데 @Scheduled 작업이 세 번 돌면 어떻게 하나요?',
      answer: `@Scheduled는 애플리케이션마다 따로 돌기 때문에 서버 수만큼 실행됩니다. DB에 작업 이름과 만료 시각을 두고, 만료된 경우에만 갱신하는 UPDATE로 한 대만 성공하게 합니다. ShedLock이 이 방식을 제공합니다.

다른 방법은 애플리케이션 밖에서 한 번만 띄우는 것입니다. 쿠버네티스 CronJob이나 별도의 배치 서버를 씁니다. 무거운 작업이라면 사용자 요청과 자원을 나눌 수 있어 이쪽이 낫습니다.

한 대에만 설정을 켜 두는 방법은 간단하지만, 그 서버가 죽으면 아무도 돌리지 않습니다.`,
      keywords: ['프로세스마다 실행', 'DB 잠금, ShedLock', 'CronJob', '한 대만 켜기의 위험'],
      followUps: ['lock-expired'],
      sources: [
        {
          title: 'Spring — 예약 작업',
          url: 'https://docs.spring.io/spring-framework/reference/integration/scheduling.html',
        },
        { title: 'ShedLock — README', url: 'https://github.com/lukas-krecan/ShedLock' },
      ],
    },
    {
      id: 'batch-restart',
      level: 'practical',
      frequent: true,
      question: '배치가 중간에 실패하면 어떻게 다시 시작하나요?',
      answer: `처리한 마지막 위치를 데이터 변경과 같은 트랜잭션에 저장해 두고, 다시 시작할 때 그다음부터 합니다. 둘이 함께 커밋되므로 빠지거나 두 번 처리되지 않습니다.

메일이나 송금처럼 DB 밖으로 나가는 일은 같은 트랜잭션으로 묶을 수 없습니다. 보낼 내역에 유일 제약을 두고 상태를 기록하며, 상대가 지원하면 멱등 키를 보내 두 번 요청해도 한 번만 처리되게 합니다.

잘못된 데이터 몇 건은 따로 기록하고 넘어가되 한도를 정합니다. 스프링 배치는 실행 기록, 재시작, 건너뛰기를 기본으로 제공합니다.`,
      keywords: ['진행 위치를 함께 커밋', '멱등 처리', '유일 제약', '멱등 키', '건너뛰기 한도'],
      sources: [
        {
          title: 'Spring — 스프링 배치의 재시작 설정',
          url: 'https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/restart.html',
        },
      ],
    },
    {
      id: 'lock-expired',
      level: 'advanced',
      question: '분산 잠금의 만료 시간보다 작업이 오래 걸리면 어떻게 되나요?',
      answer: `잠금이 풀려 다른 서버가 같은 작업을 시작할 수 있습니다. 둘이 동시에 돌게 됩니다.

만료 시간을 평소 걸리는 시간보다 넉넉히 잡고, 도는 동안 잠금을 연장하는 방법이 있습니다. 그래도 서버가 오래 멈췄다가 깨어나면 자기 잠금이 끝난 줄 모르고 계속 쓸 수 있어 완전하지 않습니다.

그래서 작업 자체를 두 번 해도 결과가 같게 만듭니다. 더 엄격해야 하면 잠금마다 커지는 번호를 주고, 저장하는 쪽에서 옛 번호의 쓰기를 거절합니다.`,
      keywords: ['만료 뒤 중복 실행', '넉넉히, 연장', '멈춤 뒤 깨어남', '멱등성', '펜싱 토큰'],
      sources: [
        { title: 'ShedLock — README', url: 'https://github.com/lukas-krecan/ShedLock' },
        {
          title: 'Martin Kleppmann — 분산 잠금 다루기',
          url: 'https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html',
        },
      ],
    },
    {
      id: 'job-did-not-run',
      level: 'practical',
      frequent: true,
      question: '예약 작업이 아예 실행되지 않은 것은 어떻게 알 수 있나요?',
      answer: `실행되지 않으면 오류 로그도 없으므로 실패 알림으로는 알 수 없습니다. 작업이 끝날 때마다 완료 시각을 지표나 외부 감시 도구에 남기고, 정한 시간 안에 새 신호가 없으면 알리게 합니다.

처리 건수도 함께 봅니다. 성공으로 끝났어도 평소 9만 건이던 것이 0건이면 문제입니다. 걸린 시간이 늘어나는 추세도 봅니다.

감시는 배치가 도는 서버 밖에 둡니다. 같은 서버에 두면 함께 죽어 아무도 알리지 못합니다.`,
      keywords: ['오류가 없는 실패', '마지막 완료 시각', '처리 건수', '밖에서 감시'],
      sources: [
        {
          title: 'Prometheus — 배치 작업 알림',
          url: 'https://prometheus.io/docs/practices/alerting/#batch-jobs',
        },
      ],
    },
    {
      id: 'swallowed-error',
      level: 'practical',
      question: '재시도를 붙여 두었는데 실패한 작업이 다시 돌지 않습니다. 무엇을 의심하나요?',
      answer: `작업 안쪽에서 오류를 잡아 로그만 남기고 정상으로 끝내는지 봅니다. 재시도는 부른 쪽이 오류를 받아야 시작하므로, 안에서 삼키면 첫 번째에 성공한 것으로 기록되고 실패 알림도 가지 않습니다.

로그를 남긴 뒤 오류를 다시 던지거나, 성공과 실패를 결과로 돌려주고 부른 쪽이 확인하게 합니다. 여러 묶음 중 일부만 실패해도 나머지를 계속해야 한다면, 끝까지 돌린 뒤 실패한 수를 모아 마지막에 알립니다.

고친 뒤에는 일부러 실패시켜 재시도와 알림이 정말 걸리는지 확인합니다.`,
      keywords: ['오류를 삼킴', '다시 던지기', '일부 실패 모으기', '일부러 실패시켜 확인'],
      followUps: ['job-did-not-run'],
      sources: [
        {
          title: 'Spring Batch — 재시도',
          url: 'https://docs.spring.io/spring-batch/reference/retry.html',
        },
      ],
    },
    {
      id: 'job-overlap',
      level: 'practical',
      question: '5분마다 도는 작업이 5분보다 오래 걸리면 어떻게 되나요?',
      answer: `도구마다 다릅니다. 스프링의 @Scheduled는 앞의 실행이 끝나야 다음을 잡으므로 같은 서버에서는 겹치지 않고 건너뜁니다. 리눅스 크론과 node-cron의 기본값은 앞이 끝났는지 보지 않아 겹칩니다. 쿠버네티스 CronJob도 기본값은 겹치는 것을 허용하고, concurrencyPolicy를 Forbid로 바꾸면 건너뜁니다.

겹치면 같은 데이터를 두 번 처리하거나 서로 잠금을 기다려 더 느려집니다. 겹침을 막는 설정이나 잠금을 두고, 그래도 겹칠 수 있다고 보고 멱등하게 만듭니다.

근본적으로는 왜 오래 걸리는지 봅니다. 걸린 시간을 기록해 두면 간격을 넘기기 전에 알 수 있습니다.`,
      keywords: ['도구마다 기본값이 다름', '겹침 막는 설정', '잠금과 멱등성', '걸린 시간 추세'],
      followUps: ['lock-expired'],
      sources: [
        {
          title: 'Kubernetes — CronJob',
          url: 'https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/',
        },
        {
          title: 'node-cron — 예약 옵션',
          url: 'https://nodecron.com/scheduling-options.html',
        },
      ],
    },
    {
      id: 'batch-vs-queue',
      level: 'practical',
      frequent: true,
      question: '배치와 메시지 큐는 어떻게 나눠 쓰나요?',
      answer: `모아야 뜻이 있거나 정한 때에 해야 하는 일은 배치로 합니다. 월 정산과 하루 통계가 예입니다. 일이 생길 때마다 바로 하면 되는 것은 큐로 넘깁니다. 주문 알림이나 이미지 변환이 예입니다.

배치는 한꺼번에 처리해 효율이 좋지만 그때까지 옛 값이 보이고 부하가 몰립니다. 큐는 바로 반영되고 부하가 퍼지지만 중복과 순서를 챙겨야 합니다.

함께 쓰기도 합니다. 평소에는 큐로 처리하고, 밤에 배치로 빠진 것을 찾아 맞춥니다.`,
      keywords: ['모아야 하는 일', '생길 때마다', '효율과 지연', '대사 배치'],
      sources: [
        { title: 'AWS — 배치 처리란', url: 'https://aws.amazon.com/what-is/batch-processing/' },
      ],
    },
  ],
};
