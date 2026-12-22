import { Area, Arrow, Card, Label, Name, Picture, Truck } from '@content/picture';

export const Overview = () => (
  <Picture
    height={362}
    label='조립 설명서(Dockerfile)로 견본 트럭(이미지)을 만들고, 견본 보관소(레지스트리)에 올려 둔다. 서버는 견본을 받아 똑같은 푸드트럭(컨테이너)을 여러 대 연다. 트럭들은 주차장의 전기와 수도(운영체제 커널)를 함께 쓴다.'
    caption='견본은 하나, 영업하는 트럭은 여러 대. 트럭 안은 각자지만 주차장의 전기와 수도는 함께 씁니다.'
  >
    <Card
      x={8}
      y={8}
      w={144}
      title='조립 설명서'
      tag='Dockerfile'
      lines={['무엇을 실을지 적는다']}
    />
    <Arrow from={[156, 44]} to={[202, 44]} />
    <Label x={179} y={34}>
      빌드
    </Label>
    <Card
      x={208}
      y={8}
      w={144}
      title='견본 트럭'
      tag='이미지'
      lines={['완성된 뒤 고칠 수 없다']}
      tone='link'
    />
    <Arrow from={[280, 82]} to={[280, 112]} />
    <Card x={188} y={118} w={164} title='견본 보관소' tag='레지스트리' />
    <Arrow from={[184, 146]} to={[112, 208]} tone='accent' />
    <Label x={84} y={148} tone='accent'>
      내려받아
    </Label>
    <Label x={84} y={166} tone='accent'>
      똑같이 연다
    </Label>
    <Area x={8} y={214} w={344} h={138} tone='link' />
    <Truck x={34} y={236} tone='accent' />
    <Truck x={148} y={236} tone='accent' />
    <Truck x={262} y={236} tone='accent' />
    <Label x={180} y={296} tone='text' size={15} bold>
      영업하는 푸드트럭들
    </Label>
    <Name x={180} y={314}>
      컨테이너
    </Name>
    <Label x={180} y={338}>
      주차장의 전기·수도는 함께 쓴다 (커널)
    </Label>
  </Picture>
);
