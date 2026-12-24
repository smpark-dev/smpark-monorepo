import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={400}
    label='은행 장부. 이체 담당은 민지에게서 빼고 수아에게 더하는 두 일을 연필로 적었다가, 둘 다 되면 펜으로 확정하고(커밋), 하나라도 안 되면 모두 지운다(롤백). 같은 시각 정산 담당은 장부를 읽는다. 연필 숫자까지 보면 더티 리드이고, 자기가 시작한 시각의 장부를 보면 흔들리지 않는다(MVCC).'
    caption='왼쪽은 "모두 되거나 모두 안 되거나", 오른쪽은 "그동안 다른 사람은 무엇을 볼까"의 이야기입니다.'
  >
    <Person x={92} y={16} tone='accent' />
    <Label x={92} y={64} tone='text' size={15} bold>
      이체 담당
    </Label>
    <Name x={92} y={83}>
      트랜잭션
    </Name>
    <Area x={6} y={96} w={172} h={92} dashed />
    <Label x={92} y={118}>
      연필로 적는다
    </Label>
    <Label x={92} y={144} tone='text' bold>
      민지 − 10만 원
    </Label>
    <Label x={92} y={168} tone='text' bold>
      수아 + 10만 원
    </Label>
    <Arrow from={[56, 194]} to={[46, 222]} tone='accent' />
    <Arrow from={[128, 194]} to={[138, 222]} dashed />
    <Card x={6} y={228} w={82} title='펜으로' tag='커밋' lines={['둘 다 됨']} tone='accent' />
    <Card x={96} y={228} w={82} title='지우기' tag='롤백' lines={['하나라도', '안 됨']} />
    <Person x={274} y={16} />
    <Label x={274} y={64} tone='text' size={15} bold>
      정산 담당
    </Label>
    <Label x={274} y={83}>
      같은 때에 장부를 읽는다
    </Label>
    <Arrow from={[236, 142]} to={[184, 142]} dashed />
    <Card
      x={240}
      y={98}
      w={114}
      title='연필도 본다'
      tag='더티 리드'
      lines={['지워질 수도', '있는 숫자다']}
    />
    <Card
      x={192}
      y={228}
      w={162}
      title='내가 시작한 때의'
      tag='스냅샷 (MVCC)'
      lines={['장부를 본다.', '도중에 안 흔들린다']}
      tone='link'
    />
    <Arrow from={[298, 190]} to={[284, 222]} tone='link' />
    <Label x={280} y={211} tone='link' anchor='end'>
      막으면
    </Label>
    <Label x={180} y={350}>
      얼마나 엄격하게 막을지 정하는 단계가
    </Label>
    <Name x={180} y={370}>
      격리 수준
    </Name>
    <Label x={180} y={390}>
      엄격할수록 안전하고, 기다리거나 다시 할 일이 는다
    </Label>
  </Picture>
);
