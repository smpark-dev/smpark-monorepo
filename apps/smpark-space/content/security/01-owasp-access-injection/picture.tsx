import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={440}
    label='호텔에서 사고가 나는 네 곳. 손님이 방 번호를 바꿔 옆방을 연다(접근 제어 실패). 신청서의 글을 직원이 지시로 읽는다(인젝션). 직원에게 직원만 갈 수 있는 금고실 심부름을 시킨다(SSRF). 뒷문이 열려 있거나 납품받은 물건이 위험하다(설정 오류, 공급망).'
    caption='네 가지 모두 "손님이 준 것을 그대로 믿었다"거나 "아무도 확인하지 않았다"에서 시작합니다.'
  >
    <Person x={36} y={150} tone='accent' />
    <Label x={36} y={198}>
      손님
    </Label>
    <Area x={84} y={6} w={270} h={330} tone='link' />
    <Label x={100} y={30} tone='text' size={15} bold anchor='start'>
      호텔
    </Label>
    <Name x={140} y={30} anchor='start'>
      우리 서버
    </Name>
    <Card
      x={136}
      y={44}
      w={206}
      title='옆방 번호를 눌렀다'
      tag='접근 제어 실패 (IDOR)'
      lines={['주인인지 안 물어봤다']}
      tone='accent'
    />
    <Card
      x={136}
      y={136}
      w={206}
      title='신청서 글을 지시로 읽었다'
      tag='인젝션'
      lines={['값과 명령이 섞였다']}
    />
    <Card
      x={136}
      y={228}
      w={206}
      title='금고실 심부름을 갔다'
      tag='SSRF'
      lines={['직원은 들어갈 수 있으니까']}
    />
    <Arrow from={[58, 146]} to={[130, 84]} tone='accent' />
    <Arrow from={[62, 170]} to={[130, 172]} tone='accent' />
    <Arrow from={[58, 194]} to={[130, 260]} tone='accent' />
    <Arrow from={[240, 308]} to={[240, 352]} tone='accent' />
    <Label x={252} y={326} anchor='start'>
      서버가 대신 간다
    </Label>
    <Card x={180} y={358} w={174} title='직원 전용 금고실' tag='내부 주소' />
    <Card
      x={6}
      y={340}
      w={150}
      title='열린 뒷문'
      tag='설정 오류 · 공급망'
      lines={['기본 비밀번호,', '오래된 부품']}
    />
  </Picture>
);
