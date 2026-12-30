import { Arrow, Card, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={396}
    label='꽃 상자에서 시든 꽃을 빼고(filter), 줄기를 하나씩 다듬고(map), 한 다발로 묶는다(reduce). 단계마다 새 상자에 담고 처음 상자는 그대로다. 작업대는 무엇을 할지 적은 카드를 받아 일한다(고차 함수와 콜백).'
    caption='작업대는 꽃을 하나씩 꺼내 줄 뿐입니다. 무엇을 할지는 손님이 건넨 카드에 적혀 있습니다.'
  >
    <Card x={70} y={6} w={220} title='처음 상자' lines={['장미 · 시든 장미 · 튤립']} />
    <Arrow from={[180, 60]} to={[180, 92]} />
    <Card x={6} y={98} w={204} title='시든 꽃을 뺀다' tag='filter' lines={['장미 · 튤립']} />
    <Card x={240} y={98} w={114} title='카드' tag='콜백' lines={['“싱싱한가?”']} tone='accent' />
    <Arrow from={[238, 134]} to={[214, 134]} tone='accent' />
    <Arrow from={[108, 170]} to={[108, 196]} />
    <Card
      x={6}
      y={202}
      w={204}
      title='하나씩 다듬는다'
      tag='map'
      lines={['짧은 장미 · 짧은 튤립']}
    />
    <Card x={240} y={202} w={114} title='카드' tag='콜백' lines={['“줄기를 짧게”']} tone='accent' />
    <Arrow from={[238, 238]} to={[214, 238]} tone='accent' />
    <Arrow from={[108, 274]} to={[108, 300]} />
    <Card
      x={6}
      y={306}
      w={204}
      title='한 다발로 묶는다'
      tag='reduce'
      lines={['꽃다발 하나']}
      tone='link'
    />
    <Card
      x={240}
      y={306}
      w={114}
      title='카드'
      tag='콜백'
      lines={['“다발에 더하기”']}
      tone='accent'
    />
    <Arrow from={[238, 342]} to={[214, 342]} tone='accent' />
    <Name x={192} y={82} anchor='start'>
      새 상자에 옮겨 담는다
    </Name>
  </Picture>
);
