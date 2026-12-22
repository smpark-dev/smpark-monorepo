import { Arrow, Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={418}
    label='한 식당에 주문하는 세 가지 방법. 메뉴판(REST)은 정해진 요리를 골라 주문한다. 주문서(GraphQL)는 원하는 것만 적어 한 번에 받는다. 주방 내선 전화(gRPC)는 정해진 짧은 말로 직원끼리 빠르게 주고받는다.'
    caption='주방은 같습니다. 누가 주문하느냐에 따라 편한 방법이 다를 뿐입니다.'
  >
    <Card
      x={6}
      y={6}
      w={222}
      title='메뉴판에서 고르기'
      tag='REST'
      lines={['GET /orders/7', '정해진 한 접시가 나온다']}
      tone='link'
    />
    <Card x={250} y={16} w={104} title='누구나' lines={['공개 API,', '일반 웹·앱']} />
    <Card
      x={6}
      y={110}
      w={222}
      title='주문서에 적기'
      tag='GraphQL'
      lines={['주문 7의 날짜와 상품 이름만', '적은 것만 한 번에 나온다']}
      tone='accent'
    />
    <Card x={250} y={120} w={104} title='화면마다' lines={['필요한 것이', '제각각일 때']} />
    <Card
      x={6}
      y={214}
      w={222}
      title='주방 내선 전화'
      tag='gRPC'
      lines={['GetOrder(7)', '약속된 짧은 말로 빠르게']}
    />
    <Card x={250} y={224} w={104} title='직원끼리' lines={['서버와 서버', '사이']} />
    <Arrow from={[116, 312]} to={[116, 344]} />
    <Label x={128} y={332} anchor='start'>
      무엇으로 주문하든
    </Label>
    <Card x={6} y={350} w={348} title='같은 주방' tag='서버의 비즈니스 로직 · DB' />
  </Picture>
);
