import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={478}
    label='손님이 주문 쪽지를 통에 넣는다(setState). 사진관은 쪽지를 모아 차례로 읽고 한 번만 새로 찍는다(배치, 렌더링). 액자를 새 사진으로 바꾸고(커밋) 손님이 보기 전에 다듬은 뒤(useLayoutEffect), 손님이 본다. 그 뒤에 남은 일을 한다(useEffect).'
    caption='쪽지를 넣어도 지금 사진은 그대로입니다. 바뀐 값은 다음 사진에 나타납니다.'
  >
    <Card x={6} y={6} w={160} title='지금 사진' lines={['인원: 0명', '이미 찍혀서 그대로']} />
    <Card
      x={194}
      y={6}
      w={160}
      title='주문 쪽지 통'
      tag='setState'
      lines={['“앞보다 한 명 더”', '“앞보다 한 명 더”']}
      tone='accent'
    />
    <Arrow from={[274, 96]} to={[214, 128]} tone='accent' />
    <Name x={150} y={118} anchor='start'>
      ① 배치
    </Name>
    <Card
      x={70}
      y={134}
      w={220}
      title='쪽지를 모아 읽고 한 번 찍는다'
      tag='② 렌더링'
      lines={['인원: 2명']}
      tone='link'
    />
    <Arrow from={[180, 206]} to={[180, 230]} />
    <Card x={70} y={236} w={220} title='액자를 새 사진으로 바꾼다' tag='③ 커밋' />
    <Arrow from={[180, 290]} to={[180, 312]} />
    <Card x={70} y={318} w={220} title='보여 주기 전에 다듬는다' tag='④ useLayoutEffect' />
    <Arrow from={[180, 372]} to={[180, 398]} tone='link' />
    <Label x={192} y={391} anchor='start' tone='link' bold>
      손님이 본다
    </Label>
    <Card x={70} y={404} w={220} title='남은 일을 한다' tag='⑤ useEffect' />
  </Picture>
);
