import { Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={416}
    label='카페를 운영하며 만나는 고민과 이름 붙은 해결법. 만드는 고민: 음료를 누가 만들까(팩토리), 하나만 있어야 하는 것은(싱글톤). 붙이는 고민: 컵에 토핑을 더하기(데코레이터), 앞에서 대신 받아 주기(프록시), 안 맞는 플러그 바꾸기(어댑터). 움직이는 고민: 계산 방법 바꿔 끼우기(전략), 음료가 나오면 알리기(옵저버).'
    caption='이름보다 굵은 글씨의 고민을 먼저 떠올립니다. 고민이 없는데 해결법부터 쓰면 복잡해지기만 합니다.'
  >
    <Label x={12} y={20} tone='text' size={15} bold anchor='start'>
      무엇을 누가 만들까
    </Label>
    <Card
      x={6}
      y={30}
      w={170}
      title='제조 담당에게 맡긴다'
      tag='팩토리'
      lines={['“라테 하나요”']}
    />
    <Card
      x={184}
      y={30}
      w={170}
      title='가게에 하나뿐인 장부'
      tag='싱글톤'
      lines={['모두가 같은 것을 본다']}
    />
    <Label x={12} y={136} tone='text' size={15} bold anchor='start'>
      어떻게 붙이고 감쌀까
    </Label>
    <Card
      x={6}
      y={146}
      w={112}
      title='토핑 더하기'
      tag='데코레이터'
      lines={['기능을', '덧붙인다']}
    />
    <Card
      x={124}
      y={146}
      w={112}
      title='앞에서 대신'
      tag='프록시'
      lines={['들여보낼지', '정한다']}
    />
    <Card
      x={242}
      y={146}
      w={112}
      title='변환 플러그'
      tag='어댑터'
      lines={['모양을', '맞춰 준다']}
    />
    <Label x={12} y={270} tone='text' size={15} bold anchor='start'>
      일을 어떻게 나누고 알릴까
    </Label>
    <Card
      x={6}
      y={280}
      w={170}
      title='계산 방법 갈아 끼우기'
      tag='전략'
      lines={['카드 · 현금 · 포인트']}
      tone='accent'
    />
    <Card
      x={184}
      y={280}
      w={170}
      title='음료 나오면 알림'
      tag='옵저버'
      lines={['신청한 사람 모두에게']}
      tone='accent'
    />
    <Label x={180} y={384}>
      모두 한 가지를 노린다
    </Label>
    <Label x={180} y={404} tone='text' bold>
      “바뀌는 부분을 떼어 내서, 나머지는 그대로 두기”
    </Label>
  </Picture>
);
