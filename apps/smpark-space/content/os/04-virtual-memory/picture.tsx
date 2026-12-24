import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={392}
    label='두 여행팀(프로세스)이 각자 1호, 2호라고 적힌 방 목록(가상 주소)을 갖고 있다. 프런트 장부(페이지 테이블)가 A팀 1호는 실제 703호, B팀 1호는 실제 215호라고 이어 준다. A팀 2호는 짐이 지하 창고(스왑)에 있어서, 찾으면 그때 방으로 올려 온다(페이지 폴트).'
    caption='두 팀 모두 "1호"를 쓰지만 실제 방은 다릅니다. 손님은 실제 방 번호를 모르고, 알 필요도 없습니다.'
  >
    <Card x={6} y={6} w={164} title='A팀의 방 목록' tag='가상 주소' lines={['1호 · 2호']} />
    <Card x={190} y={6} w={164} title='B팀의 방 목록' tag='가상 주소' lines={['1호']} />
    <Arrow from={[88, 80]} to={[128, 108]} />
    <Arrow from={[272, 80]} to={[232, 108]} />
    <Card
      x={48}
      y={114}
      w={264}
      title='프런트의 장부'
      tag='페이지 테이블'
      lines={['A팀 1호 → 703호', 'B팀 1호 → 215호', 'A팀 2호 → 방에 없음 (창고)']}
      tone='link'
    />
    <Arrow from={[110, 224]} to={[86, 262]} />
    <Arrow from={[250, 224]} to={[274, 304]} tone='accent' />
    <Label x={194} y={250}>
      창고에 있으면
    </Label>
    <Name x={194} y={269}>
      페이지 폴트
    </Name>
    <Card
      x={6}
      y={268}
      w={130}
      h={114}
      title='실제 객실'
      tag='물리 메모리'
      lines={['703호: A팀', '215호: B팀']}
    />
    <Card
      x={204}
      y={310}
      w={150}
      title='지하 창고'
      tag='스왑 (디스크)'
      lines={['A팀 2호의 짐']}
      tone='accent'
    />
    <Arrow from={[200, 346]} to={[142, 338]} tone='accent' />
    <Label x={170} y={376} tone='accent'>
      올려 온다
    </Label>
  </Picture>
);
