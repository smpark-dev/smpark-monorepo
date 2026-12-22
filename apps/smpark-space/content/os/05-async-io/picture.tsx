import { Arrow, Bell, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={322}
    label='심부름꾼 한 명(스레드)이 커피, 빵, 꽃 심부름을 맡기고 가게마다 진동벨을 받는다. 가게들이 준비하는 동안 다른 심부름을 받고, 울린 벨이 있으면 그 가게만 찾아간다.'
    caption='일은 가게들이 동시에 하고, 심부름꾼은 한 명입니다. 서서 기다리지 않아서 한 명으로도 충분합니다.'
  >
    <Person x={180} y={22} tone='accent' />
    <Label x={180} y={70} tone='text' size={15} bold>
      심부름꾼 한 명
    </Label>
    <Name x={180} y={88}>
      스레드 하나 · 이벤트 루프
    </Name>
    <Arrow from={[138, 98]} to={[66, 158]} dashed />
    <Arrow from={[180, 98]} to={[180, 158]} dashed />
    <Arrow from={[296, 158]} to={[226, 98]} tone='accent' />
    <Label x={14} y={112} anchor='start'>
      ① 맡기고
    </Label>
    <Label x={14} y={130} anchor='start'>
      바로 떠난다
    </Label>
    <Label x={346} y={112} tone='accent' anchor='end'>
      ② 다 되면
    </Label>
    <Label x={346} y={130} tone='accent' anchor='end'>
      벨이 울린다
    </Label>
    <Card x={6} y={164} w={110} title='커피 가게' tag='다른 서버' lines={['만드는 중']} />
    <Card x={125} y={164} w={110} title='빵집' tag='DB' lines={['굽는 중']} />
    <Card
      x={244}
      y={164}
      w={110}
      title='꽃집'
      tag='결제 회사'
      lines={['다 됐어요!']}
      tone='accent'
    />
    <Bell x={61} y={250} />
    <Bell x={180} y={250} />
    <Bell x={299} y={250} tone='accent' />
    <Label x={180} y={288}>
      벨을 한꺼번에 지켜보다가 울린 것만 알려 주는 일은
    </Label>
    <Name x={180} y={308}>
      운영체제가 맡는다 (I/O 멀티플렉싱)
    </Name>
  </Picture>
);
