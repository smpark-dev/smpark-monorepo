import { Area, Arrow, Card, Key, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={330}
    label='거실(전역) 안에 makeCounter의 방이 있고, 방 안 화이트보드에 count가 적혀 있다. 방에서 나온 함수는 방 열쇠를 가지고 있어서, 나중에도 화이트보드의 지금 값을 보고 고칠 수 있다. 열쇠가 없는 사람은 볼 수 없다.'
    caption='방 안에서는 거실이 보이지만, 거실에서는 방 안이 안 보입니다. 열쇠를 가진 함수만 다시 들어갈 수 있습니다.'
  >
    <Area x={6} y={8} w={348} h={312} />
    <Label x={22} y={32} tone='text' size={15} bold anchor='start'>
      거실
    </Label>
    <Name x={60} y={32} anchor='start'>
      전역 스코프
    </Name>
    <Area x={22} y={52} w={176} h={170} tone='link' />
    <Label x={110} y={76} tone='text' size={15} bold>
      makeCounter의 방
    </Label>
    <Name x={110} y={95}>
      함수 스코프
    </Name>
    <Card x={42} y={116} w={136} h={56} title='count = 2' lines={['화이트보드']} />
    <Label x={110} y={204}>
      안에서는 거실도 보인다
    </Label>
    <Person x={290} y={106} tone='accent' />
    <Key x={312} y={122} />
    <Label x={284} y={158} tone='text' bold>
      방에서 나온 함수
    </Label>
    <Name x={284} y={176}>
      클로저
    </Name>
    <Arrow from={[266, 128]} to={[184, 142]} tone='accent' />
    <Label x={272} y={212} tone='accent'>
      지금 값을 보고 고친다
    </Label>
    <Person x={62} y={258} />
    <Label x={92} y={272} anchor='start'>
      열쇠 없는 사람
    </Label>
    <Label x={92} y={291} anchor='start'>
      방 안의 count를 볼 수 없다
    </Label>
  </Picture>
);
