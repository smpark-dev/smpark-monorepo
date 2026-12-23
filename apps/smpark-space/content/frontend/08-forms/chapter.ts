import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

export const forms: Chapter = {
  slug: 'forms',
  order: 8,
  title: '폼과 입력 다루기 — 은행 창구의 신청서',
  summary:
    '제어와 비제어의 속도, 검증 시점, 서버 오류 보여 주기, 중복 제출, 파일 올리기, 임시 저장',
  importance: 'frequent',
  goals: [
    '칸이 많은 폼이 느린 까닭과 고치는 법을 말할 수 있습니다.',
    '두 번 누르기를 화면과 서버에서 나눠 막을 수 있습니다.',
    '검증을 언제, 어디서 할지 정할 수 있습니다.',
  ],
  minutes: 15,
  prerequisites: '3장(훅과 상태)',
  Note,
  deep: {
    summary:
      '폼에서 무엇이 빠지고 어느 버튼이 눌리는지, 파일은 어떤 글자로 나가는지 직접 확인했습니다.',
    minutes: 6,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'double-submit',
      level: 'basic',
      frequent: true,
      question: '사용자가 결제 버튼을 두 번 누르면 어떻게 막나요?',
      answer: `화면과 서버 두 곳에서 막습니다. 화면에서는 누르는 즉시 버튼을 비활성화하고 진행 중임을 보여 줍니다. 하지만 상태는 다시 그려진 뒤에 반영되고, 새로 고침이나 네트워크 재시도, 다른 탭까지는 막지 못합니다.

그래서 서버에서 멱등 키로 막습니다. 폼을 열 때 고유한 키를 만들어 함께 보내고, 서버는 같은 키가 다시 오면 새로 처리하지 않고 저장해 둔 첫 결과를 돌려줍니다.

키는 유일 제약으로 저장해 동시에 두 요청이 와도 하나만 통과하게 합니다. 실패하면 버튼을 다시 풀어 줍니다.`,
      keywords: [
        '버튼 비활성화는 편의',
        '다시 그린 뒤 반영',
        '멱등 키',
        '유일 제약',
        '첫 결과 반환',
      ],
      followUps: ['react-form-action'],
      sources: [
        { title: 'Stripe — 멱등 요청', url: 'https://docs.stripe.com/api/idempotent_requests' },
      ],
    },
    {
      id: 'validate-where',
      level: 'basic',
      frequent: true,
      question: '입력값 검증은 프론트엔드와 백엔드 중 어디서 하나요?',
      answer: `둘 다 합니다. 프론트엔드 검증은 사용자에게 빨리 알려 주기 위한 것이고, 백엔드 검증은 데이터를 지키기 위한 것입니다. 브라우저를 거치지 않고 요청을 보낼 수 있으므로 서버 검증은 뺄 수 없습니다.

중복 이메일이나 재고처럼 서버만 알 수 있는 것도 있습니다. 서버는 어느 필드가 왜 잘못됐는지를 구조화해 돌려주고, 화면은 그 칸 아래에 보여 줍니다.

규칙이 어긋나지 않게 스키마를 공유하거나 서버의 규칙을 기준으로 삼습니다.`,
      keywords: ['친절 / 방어', '우회 가능', '서버만 아는 규칙', '필드별 오류', '스키마 공유'],
      sources: [
        {
          title: 'MDN — 폼 검증',
          url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
        },
      ],
    },
    {
      id: 'big-form-slow',
      level: 'practical',
      frequent: true,
      question: '입력 칸이 많은 폼에서 타이핑이 느립니다. 어떻게 하겠습니까?',
      answer: `먼저 프로파일러로 한 글자를 칠 때 무엇이 다시 그려지는지 봅니다. 모든 값을 부모의 상태 하나에 두면 글자마다 전체 칸이 다시 그려지는 경우가 많습니다.

값을 비제어로 두고 제출할 때 FormData로 읽거나, React Hook Form처럼 칸별로 구독하는 도구를 씁니다. 상태가 필요하면 그 값을 쓰는 작은 컴포넌트 안으로 내립니다.

그래도 무거운 부분은 memo로 건너뛰게 하고, 비싼 검증이나 미리보기는 디바운스하거나 useDeferredValue로 늦춥니다. 단계로 나눠 한 번에 보이는 칸을 줄이는 것도 방법입니다.`,
      keywords: ['프로파일러', '부모의 상태 하나', '비제어, FormData', '상태를 아래로', '디바운스'],
      sources: [
        { title: 'React — input', url: 'https://react.dev/reference/react-dom/components/input' },
      ],
    },
    {
      id: 'validation-timing',
      level: 'practical',
      frequent: true,
      question: '폼 검증 메시지는 언제 보여 주는 것이 좋나요?',
      answer: `처음에는 칸을 떠날 때 보여 줍니다. 입력 중에 보여 주면 아직 다 적지 않은 값을 틀렸다고 하게 됩니다. 한 번 틀렸다고 표시한 칸은 고치는 즉시 다시 확인해 메시지를 없앱니다.

제출할 때는 전체를 확인하고 처음 틀린 칸으로 포커스를 옮깁니다. 적은 값은 지우지 않습니다.

메시지는 무엇이 틀렸는지보다 어떻게 고칠지를 적습니다. 색만으로 구분하지 않고 aria-invalid와 aria-describedby로 칸과 연결합니다.`,
      keywords: [
        'blur에서 처음',
        '틀린 뒤엔 즉시',
        '첫 오류로 포커스',
        '고치는 방법',
        'aria-describedby',
      ],
      sources: [
        {
          title: 'W3C WAI — 폼 알림',
          url: 'https://www.w3.org/WAI/tutorials/forms/notifications/',
        },
      ],
    },
    {
      id: 'upload-formdata',
      level: 'practical',
      frequent: true,
      question: '파일을 업로드하는 폼은 어떻게 만드나요?',
      answer: `작은 파일은 FormData에 담아 fetch로 보냅니다. Content-Type은 직접 지정하지 않습니다. 브라우저가 파트를 구분하는 boundary를 포함해 채워야 서버가 읽을 수 있습니다.

큰 파일은 서버가 미리 서명한 URL을 받아 저장소로 바로 올리고, 폼에는 올린 파일의 식별자만 담습니다. 서버의 메모리와 대역폭을 아낍니다.

진행률이 필요하면 XMLHttpRequest의 upload 이벤트를 씁니다. 종류와 크기를 화면에서 먼저 확인하되, 서버에서 반드시 다시 확인합니다.`,
      keywords: ['FormData', 'boundary', '미리 서명한 URL', '진행률', '서버 재확인'],
      sources: [
        {
          title: 'MDN — FormData 사용하기',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Using_FormData_Objects',
        },
      ],
    },
    {
      id: 'react-form-action',
      level: 'advanced',
      question: 'React 19의 form action과 useActionState는 무엇이 편한가요?',
      answer: `form의 action에 함수를 넘기면 FormData를 받아 처리하고, useActionState가 결과와 진행 중 여부를 함께 돌려줍니다. 로딩과 오류를 위한 상태를 따로 만들지 않아도 됩니다.

액션이 끝나면 비제어 입력이 초기화되므로, 실패했을 때 적은 값을 살리려면 결과에 담아 defaultValue로 돌려줘야 합니다.

서버 액션으로 쓰면 사실상 공개된 API이므로 함수 안에서 인증과 인가, 입력 검증을 해야 합니다. 중복 제출을 하나로 합쳐 주지는 않아 멱등 처리는 따로 필요합니다.`,
      keywords: [
        'FormData를 받는 함수',
        '결과와 pending',
        '비제어 초기화',
        '서버 액션은 공개 API',
        '멱등은 별도',
      ],
      sources: [
        {
          title: 'React — useActionState',
          url: 'https://react.dev/reference/react/useActionState',
        },
        { title: 'React — form', url: 'https://react.dev/reference/react-dom/components/form' },
      ],
    },
    {
      id: 'optimistic-update',
      level: 'advanced',
      question: '낙관적 업데이트는 언제 쓰고 언제 피하나요?',
      answer: `서버의 응답을 기다리지 않고 화면을 먼저 바꾸는 방법입니다. 좋아요나 목록 순서 바꾸기처럼 거의 성공하고, 실패해도 되돌리기 쉬운 일에 씁니다.

실패하면 이전 상태로 되돌리고 사용자에게 알려야 합니다. 여러 번 빠르게 눌렀을 때 늦게 온 응답이 최신 상태를 덮지 않게 순서도 다룹니다.

결제나 예약처럼 결과가 확정돼야 하는 일에는 쓰지 않습니다. 성공했다고 보여 준 뒤 취소되는 것이 기다리는 것보다 나쁩니다.`,
      keywords: ['먼저 바꾸고 되돌림', '성공률이 높은 일', '응답 순서', '결제에는 금물'],
      sources: [
        { title: 'React — useOptimistic', url: 'https://react.dev/reference/react/useOptimistic' },
      ],
    },
  ],
};
