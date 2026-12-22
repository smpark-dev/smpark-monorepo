import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={430}
    label='청소 업체(클라이언트)가 입주민을 관리실(인가 서버)로 보낸다. 입주민이 관리실에서 본인 확인을 하고 허락하면, 업체는 교환권(인가 코드)을 받는다. 업체는 교환권과 업체 신분증을 관리실에 내고 임시 출입증(access 토큰)을 받아, 허락된 거실(자원 서버)에만 들어간다.'
    caption='업체는 현관 비밀번호를 끝까지 모릅니다. 허락받은 곳만 여는 임시 출입증을 받을 뿐입니다.'
  >
    <Card x={6} y={6} w={128} title='청소 업체' tag='클라이언트(앱)' />
    <Card x={226} y={6} w={128} title='관리실' tag='인가 서버' tone='link' />
    <line x1={52} y1={60} x2={52} y2={356} stroke='rgb(var(--c-border))' strokeWidth={1.5} />
    <line x1={308} y1={60} x2={308} y2={326} stroke='rgb(var(--c-border))' strokeWidth={1.5} />
    <Label x={180} y={84}>
      ① 입주민을 관리실로 보낸다
    </Label>
    <Arrow from={[58, 92]} to={[302, 92]} />
    <Area x={82} y={108} w={196} h={64} dashed />
    <Person x={106} y={122} tone='accent' />
    <Label x={132} y={136} tone='text' bold anchor='start'>
      ② 입주민(나)
    </Label>
    <Label x={132} y={155} anchor='start'>
      본인 확인하고 허락한다
    </Label>
    <Label x={180} y={198}>
      ③ 한 번만 쓰는 교환권
    </Label>
    <Name x={180} y={226}>
      인가 코드
    </Name>
    <Arrow from={[302, 206]} to={[58, 206]} dashed />
    <Label x={180} y={252}>
      ④ 교환권 + 업체 신분증
    </Label>
    <Arrow from={[58, 260]} to={[302, 260]} />
    <Label x={180} y={288}>
      ⑤ 임시 출입증
    </Label>
    <Arrow from={[302, 296]} to={[58, 296]} tone='accent' />
    <Name x={180} y={316}>
      access 토큰
    </Name>
    <Arrow from={[52, 330]} to={[52, 362]} tone='accent' />
    <Label x={66} y={350} anchor='start'>
      ⑥ 출입증을 대고 들어간다
    </Label>
    <Card
      x={6}
      y={368}
      w={348}
      h={54}
      title='우리 집 거실 (침실은 안 열린다)'
      tag='자원 서버(API)'
    />
  </Picture>
);
