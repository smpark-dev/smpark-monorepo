import { Arrow, Card, Commit, Flag, Label, Link, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={398}
    label='방(작업 폴더)에서 물건을 고치고, 촬영대(스테이징 영역)에 올리고, 찰칵 찍으면 사진(커밋)이 앨범(내 저장소)에 붙는다. 사진은 앞 사진과 이어지고, main 이름표(브랜치)는 가장 새 사진에 붙어 있다. 앨범은 회사의 공용 앨범(원격 저장소)과 주고받는다.'
    caption='고치기 → 올리기 → 찍기 → 나누기. 이 네 걸음이 Git으로 일하는 하루입니다.'
  >
    <Card x={6} y={6} w={150} title='내 방' tag='작업 폴더' lines={['파일을 고친다']} />
    <Arrow from={[160, 42]} to={[198, 42]} tone='accent' />
    <Label x={179} y={32} tone='accent' bold>
      add
    </Label>
    <Card x={204} y={6} w={150} title='촬영대' tag='스테이징 영역' lines={['찍을 것을 올린다']} />
    <Arrow from={[280, 84]} to={[280, 128]} tone='accent' />
    <Label x={270} y={112} tone='accent' bold anchor='end'>
      commit
    </Label>
    <rect
      x={6}
      y={134}
      width={348}
      height={132}
      rx={12}
      fill='none'
      stroke='rgb(var(--c-link))'
      strokeWidth={1.5}
    />
    <Label x={22} y={158} tone='text' size={15} bold anchor='start'>
      내 앨범
    </Label>
    <Name x={82} y={158} anchor='start'>
      내 저장소
    </Name>
    <Link from={[62, 208]} to={[280, 208]} />
    <Commit x={62} y={208} name='A' />
    <Commit x={170} y={208} name='B' />
    <Commit x={280} y={208} name='C' tone='accent' />
    <Flag x={280} y={182}>
      main
    </Flag>
    <Label x={170} y={250}>
      사진마다 바로 앞 사진이 적혀 있다
    </Label>
    <Arrow from={[120, 272]} to={[120, 318]} tone='accent' />
    <Label x={110} y={300} tone='accent' bold anchor='end'>
      push
    </Label>
    <Arrow from={[240, 318]} to={[240, 272]} />
    <Label x={250} y={300} tone='text' bold anchor='start'>
      fetch · pull
    </Label>
    <Card
      x={6}
      y={324}
      w={348}
      title='함께 보는 공용 앨범'
      tag='원격 저장소 (GitHub)'
      tone='link'
    />
  </Picture>
);

export const Undo = () => (
  <Picture
    height={300}
    label='A, B, C 커밋이 있을 때 C를 되돌리는 두 방법. reset은 main 이름표를 B로 옮겨 C가 기록에서 빠진다. revert는 C를 거꾸로 되돌리는 새 커밋 C 다시를 뒤에 붙이고 C도 기록에 남는다.'
    caption='혼자만 가진 커밋이면 reset, 이미 나눈 커밋이면 revert입니다.'
  >
    <Name x={14} y={22} anchor='start'>
      reset
    </Name>
    <Label x={62} y={22} anchor='start'>
      이름표를 뒤로 옮긴다
    </Label>
    <Link from={[50, 82]} to={[150, 82]} />
    <Commit x={50} y={82} name='A' />
    <Commit x={150} y={82} name='B' tone='accent' />
    <Commit x={250} y={82} name='C' dashed />
    <Flag x={150} y={54}>
      main
    </Flag>
    <Label x={250} y={118}>
      기록에서 빠진다
    </Label>
    <line x1={6} y1={146} x2={354} y2={146} stroke='rgb(var(--c-border))' />
    <Name x={14} y={176} anchor='start'>
      revert
    </Name>
    <Label x={66} y={176} anchor='start'>
      반대로 바꾸는 커밋을 더한다
    </Label>
    <Link from={[50, 236]} to={[320, 236]} />
    <Commit x={50} y={236} name='A' />
    <Commit x={140} y={236} name='B' />
    <Commit x={230} y={236} name='C' />
    <Commit x={320} y={236} name='−C' tone='accent' />
    <Flag x={320} y={208}>
      main
    </Flag>
    <Label x={230} y={272}>
      C도 기록에 남는다
    </Label>
  </Picture>
);
