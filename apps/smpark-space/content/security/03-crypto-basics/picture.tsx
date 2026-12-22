import { Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={318}
    label='편지를 지키는 네 도구. 지문(해시)은 바뀌었는지 비교한다. 잠긴 상자(암호화)는 내용을 숨긴다. 둘이 나눠 가진 도장(HMAC)은 우리끼리만 확인한다. 나만 가진 도장(전자 서명)은 누구나 확인한다. 내용을 숨기는 것은 잠긴 상자뿐이다.'
    caption='무엇을 지키고 싶은지에 따라 도구가 다릅니다. 내용을 숨겨 주는 것은 잠긴 상자뿐입니다.'
  >
    <Label x={92} y={18} bold>
      열쇠나 도장이 없다
    </Label>
    <Card
      x={8}
      y={28}
      w={168}
      title='편지의 지문'
      tag='해시'
      lines={['누구나 만들 수 있다', '바뀌었는지 비교']}
    />
    <Label x={268} y={18} bold>
      내용을 숨긴다
    </Label>
    <Card
      x={184}
      y={28}
      w={168}
      title='잠긴 상자'
      tag='암호화'
      lines={['열쇠가 있어야 읽는다', '열면 원래대로']}
      tone='accent'
    />
    <Label x={180} y={150} bold>
      누가 보냈는지 확인한다
    </Label>
    <Card
      x={8}
      y={162}
      w={168}
      title='나눠 가진 도장'
      tag='HMAC'
      lines={['둘이 같은 도장을 쓴다', '우리끼리만 확인']}
      tone='link'
    />
    <Card
      x={184}
      y={162}
      w={168}
      title='나만 가진 도장'
      tag='전자 서명'
      lines={['나만 찍을 수 있다', '누구나 확인']}
      tone='link'
    />
    <Label x={180} y={280}>
      지문과 도장은 내용을 숨기지 않는다.
    </Label>
    <Label x={180} y={300}>
      숨기려면 상자에도 넣어야 한다.
    </Label>
  </Picture>
);
