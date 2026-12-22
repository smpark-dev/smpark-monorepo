import { Area, Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={424}
    label='창고 안에서는 검수원(타입 검사기)이 상자의 라벨(타입)을 보고 잘못 넣은 것을 찾아낸다. 출고할 때 라벨을 모두 떼어 낸다(컴파일). 그래서 실행 중에는 라벨이 없고, 바깥에서 들어온 상자(API 응답)는 열어서 직접 확인해야 한다(런타임 검증).'
    caption='라벨은 창고 안에서만 붙어 있습니다. 밖에서 온 상자는 겉에 뭐라고 적혀 있든 열어 봐야 압니다.'
  >
    <Area x={6} y={6} w={348} h={174} tone='link' />
    <Label x={20} y={32} tone='text' size={15} bold anchor='start'>
      창고 안
    </Label>
    <Name x={80} y={32} anchor='start'>
      코드를 쓰는 동안
    </Name>
    <Card
      x={20}
      y={46}
      w={136}
      title='라벨 붙은 상자'
      tag='타입'
      lines={['“숫자”', '“이름, 나이”']}
    />
    <Arrow from={[162, 90]} to={[198, 90]} />
    <Card
      x={204}
      y={46}
      w={136}
      title='검수원'
      tag='타입 검사'
      lines={['라벨이 다르면', '빨간 줄!']}
      tone='accent'
    />
    <Label x={180} y={164}>
      실행해 보기 전에 실수를 찾는다
    </Label>
    <Arrow from={[180, 186]} to={[180, 226]} tone='accent' />
    <Label x={192} y={203} tone='text' bold anchor='start'>
      출고할 때 라벨을 뗀다
    </Label>
    <Name x={192} y={222} anchor='start'>
      컴파일
    </Name>
    <Area x={6} y={234} w={348} h={184} dashed />
    <Label x={20} y={260} tone='text' size={15} bold anchor='start'>
      창고 밖
    </Label>
    <Name x={80} y={260} anchor='start'>
      실행하는 동안 (자바스크립트)
    </Name>
    <Card x={20} y={276} w={130} h={92} title='라벨 없는 상자' lines={['검수원도', '이제 없다']} />
    <Card
      x={200}
      y={276}
      w={140}
      title='밖에서 온 상자'
      tag='API 응답'
      lines={['열어서 확인', '해야 한다']}
      tone='accent'
    />
    <Name x={270} y={392}>
      런타임 검증
    </Name>
    <Arrow from={[196, 322]} to={[156, 322]} dashed />
  </Picture>
);
