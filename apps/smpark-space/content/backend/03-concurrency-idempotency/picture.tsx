import { Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={436}
    label='표가 한 장 남았다. 두 매표원이 각자 1장 남음을 보고 둘 다 팔아 버리는 것이 경쟁 상태다. 막는 방법은 세 가지다. 확인과 판매를 한 번에 하기(조건부 UPDATE), 장부를 잡고 있기(비관적 잠금), 적기 전에 바뀌었는지 확인하기(낙관적 잠금). 같은 손님이 두 번 보낸 신청은 접수 번호(멱등성 키)로 알아본다.'
    caption='위는 "다른 손님끼리" 부딪히는 문제, 맨 아래는 "같은 손님이 두 번" 보내는 문제입니다.'
  >
    <Person x={50} y={10} />
    <Label x={50} y={58}>
      매표원 A
    </Label>
    <Person x={310} y={10} />
    <Label x={310} y={58}>
      매표원 B
    </Label>
    <Card x={112} y={8} w={136} title='장부: 1장 남음' tag='DB' tone='link' />
    <Arrow from={[78, 30]} to={[106, 30]} dashed />
    <Arrow from={[282, 30]} to={[254, 30]} dashed />
    <Label x={180} y={88} tone='accent' bold>
      둘 다 “1장 남았네” 하고 팔면 두 장이 팔린다
    </Label>
    <Name x={180} y={107}>
      경쟁 상태
    </Name>
    <Arrow from={[180, 116]} to={[180, 140]} />
    <Card
      x={6}
      y={146}
      w={348}
      title='① 확인하면서 바로 판다'
      tag='조건부 UPDATE'
      lines={['끼어들 틈이 없다. 가장 먼저 생각할 방법']}
      tone='accent'
    />
    <Card
      x={6}
      y={230}
      w={170}
      title='② 장부를 잡고 있다'
      tag='비관적 잠금'
      lines={['다른 사람은 기다린다']}
    />
    <Card
      x={184}
      y={230}
      w={170}
      title='③ 적기 전에 본다'
      tag='낙관적 잠금'
      lines={['바뀌었으면 다시 한다']}
    />
    <line x1={6} y1={324} x2={354} y2={324} stroke='rgb(var(--c-border))' />
    <Person x={50} y={344} tone='accent' />
    <Label x={50} y={392}>
      같은 손님
    </Label>
    <Arrow from={[80, 356]} to={[128, 356]} tone='accent' />
    <Arrow from={[80, 378]} to={[128, 378]} tone='accent' dashed />
    <Label x={50} y={410}>
      두 번 보냄
    </Label>
    <Card
      x={134}
      y={334}
      w={220}
      title='접수 번호가 같네?'
      tag='멱등성 키'
      lines={['한 번만 처리하고,', '처음 결과를 다시 알려 준다']}
      tone='link'
    />
  </Picture>
);
