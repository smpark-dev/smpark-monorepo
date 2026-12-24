import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={432}
    label='간판 이름을 사고(도메인 등록), 안내소를 정하고(네임서버), 안내소 장부에 이름과 주소를 적는다(DNS 레코드). 손님이 이름을 말하면 안내소가 주소를 알려 주고, 손님은 그 주소의 가게로 간다. 손님은 한동안 주소를 기억한다(TTL).'
    caption='왼쪽은 주인이 한 번 해 두는 준비, 오른쪽은 손님이 올 때마다 일어나는 일입니다.'
  >
    <Label x={88} y={18} tone='text' size={15} bold>
      주인이 하는 준비
    </Label>
    <Card
      x={6}
      y={30}
      w={164}
      title='① 이름 등록하기'
      tag='도메인 등록 대행사'
      lines={['해마다 연장한다']}
    />
    <Arrow from={[88, 108]} to={[88, 132]} tone='accent' />
    <Card
      x={6}
      y={138}
      w={164}
      title='② 안내소 정하기'
      tag='네임서버'
      lines={['“여기에 물어보세요”']}
    />
    <Arrow from={[88, 216]} to={[88, 240]} tone='accent' />
    <Card
      x={6}
      y={246}
      w={348}
      title='③ 안내소 장부에 적기'
      tag='DNS 레코드'
      lines={[
        'example.com → 203.0.113.10 (A)',
        'www → example.com의 다른 이름 (CNAME)',
        'example.com 편지 → 우체국 (MX)',
      ]}
      tone='link'
    />
    <Label x={272} y={18} tone='text' size={15} bold>
      손님이 올 때
    </Label>
    <Card
      x={190}
      y={84}
      w={164}
      title='손님'
      tag='브라우저 · DNS 리졸버'
      lines={['주소를 한동안 기억한다']}
      tone='accent'
    />
    <Name x={272} y={176}>
      TTL
    </Name>
    <Arrow from={[240, 186]} to={[240, 240]} tone='accent' />
    <Arrow from={[304, 240]} to={[304, 186]} />
    <Label x={232} y={216} anchor='end'>
      어디예요?
    </Label>
    <Label x={312} y={216} anchor='start'>
      주소
    </Label>
    <Card x={190} y={376} w={164} h={50} title='우리 가게' tag='서버' tone='accent' />
    <Label x={14} y={396} anchor='start'>
      주소를 알면 가게로
    </Label>
    <Label x={14} y={414} anchor='start'>
      바로 간다
    </Label>
    <Arrow from={[130, 402]} to={[184, 402]} tone='accent' />
  </Picture>
);
