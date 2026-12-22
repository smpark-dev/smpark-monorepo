import { Commit, Flag, Label, Link, Name, Picture } from '@content/picture';

const Divider = ({ y }: { y: number }) => (
  <line x1={6} y1={y} x2={354} y2={y} stroke='rgb(var(--c-border))' />
);

export const Overview = () => (
  <Picture
    height={640}
    label='main에 A, B, E가 있고 login 브랜치가 B에서 갈라져 C, D를 가지고 있다. 머지 커밋은 E와 D를 모두 앞 커밋으로 갖는 M을 만든다. 스쿼시는 C와 D를 합친 새 커밋 S 하나를 E 뒤에 붙인다. 리베이스는 C와 D를 E 뒤에 다시 만들어 C 프라임, D 프라임으로 붙인다.'
    caption='충돌이 없다면 세 방법의 마지막 파일 내용은 똑같습니다. 달라지는 것은 기록의 모양입니다.'
  >
    <Label x={14} y={22} tone='text' size={15} bold anchor='start'>
      합치기 전
    </Label>
    <Link from={[40, 66]} to={[250, 66]} />
    <Link from={[110, 66]} to={[180, 120]} />
    <Link from={[180, 120]} to={[250, 120]} />
    <Commit x={40} y={66} name='A' />
    <Commit x={110} y={66} name='B' />
    <Commit x={250} y={66} name='E' />
    <Commit x={180} y={120} name='C' tone='link' />
    <Commit x={250} y={120} name='D' tone='link' />
    <Flag x={304} y={70}>
      main
    </Flag>
    <Flag x={304} y={124}>
      login
    </Flag>
    <Divider y={152} />

    <Name x={14} y={178} anchor='start'>
      ① 머지 커밋
    </Name>
    <Label x={100} y={178} anchor='start'>
      갈라졌다 만난 모양이 남는다
    </Label>
    <Link from={[40, 216]} to={[304, 216]} />
    <Link from={[110, 216]} to={[170, 270]} />
    <Link from={[170, 270]} to={[230, 270]} />
    <Link from={[230, 270]} to={[304, 216]} tone='accent' />
    <Commit x={40} y={216} name='A' />
    <Commit x={110} y={216} name='B' />
    <Commit x={200} y={216} name='E' />
    <Commit x={170} y={270} name='C' tone='link' />
    <Commit x={230} y={270} name='D' tone='link' />
    <Commit x={304} y={216} name='M' tone='accent' />
    <Label x={312} y={272} tone='accent'>
      부모가 둘
    </Label>
    <Divider y={304} />

    <Name x={14} y={330} anchor='start'>
      ② 스쿼시
    </Name>
    <Label x={82} y={330} anchor='start'>
      한 장으로 눌러 담는다
    </Label>
    <Link from={[40, 368]} to={[304, 368]} />
    <Commit x={40} y={368} name='A' />
    <Commit x={110} y={368} name='B' />
    <Commit x={200} y={368} name='E' />
    <Commit x={304} y={368} name='S' tone='accent' />
    <Commit x={170} y={420} name='C' dashed />
    <Commit x={230} y={420} name='D' dashed />
    <Label x={312} y={412} tone='accent'>
      C + D의
    </Label>
    <Label x={312} y={430} tone='accent'>
      내용
    </Label>
    <Label x={84} y={425}>
      main에 안 남음
    </Label>
    <Divider y={454} />

    <Name x={14} y={480} anchor='start'>
      ③ 리베이스
    </Name>
    <Label x={94} y={480} anchor='start'>
      E 뒤에 다시 찍어 붙인다
    </Label>
    <Link from={[40, 518]} to={[326, 518]} />
    <Commit x={40} y={518} name='A' />
    <Commit x={110} y={518} name='B' />
    <Commit x={180} y={518} name='E' />
    <Commit x={250} y={518} name='C′' tone='accent' />
    <Commit x={320} y={518} name='D′' tone='accent' />
    <Label x={284} y={556} tone='accent'>
      새 커밋 (번호가 다르다)
    </Label>
    <Divider y={580} />
    <Label x={180} y={606} tone='text' bold>
      A·B·E·M / A·B·E·S / A·B·E·C′·D′
    </Label>
    <Label x={180} y={626}>
      main만 따라 읽으면 이렇게 보인다
    </Label>
  </Picture>
);

export const FastForward = () => (
  <Picture
    height={262}
    label='main이 B에 머물러 있고 login만 C, D로 앞서 있다. 빨리 감기로 합치면 main 이름표가 B에서 D로 옮겨 갈 뿐 새 커밋은 생기지 않는다. no-ff로 합치면 M이라는 머지 커밋을 일부러 만든다.'
    caption='같은 상황에서도 고를 수 있습니다. 아래는 일부러 갈래를 남긴 모양입니다.'
  >
    <Name x={14} y={22} anchor='start'>
      빨리 감기
    </Name>
    <Label x={82} y={22} anchor='start'>
      이름표만 앞으로 옮긴다
    </Label>
    <Link from={[50, 86]} to={[290, 86]} />
    <Commit x={50} y={86} name='A' />
    <Commit x={130} y={86} name='B' />
    <Commit x={210} y={86} name='C' tone='link' />
    <Commit x={290} y={86} name='D' tone='link' />
    <Flag x={130} y={58} tone='plain'>
      main
    </Flag>
    <path
      d='M156 48 C190 34 230 34 262 48'
      fill='none'
      stroke='rgb(var(--c-accent))'
      strokeWidth={1.8}
      strokeDasharray='4 5'
    />
    <Flag x={290} y={58} tone='accent'>
      main
    </Flag>
    <Label x={180} y={122}>
      새로 생긴 커밋이 없다
    </Label>
    <Divider y={140} />
    <Name x={14} y={166} anchor='start'>
      --no-ff
    </Name>
    <Label x={74} y={166} anchor='start'>
      합쳤다는 기록을 일부러 남긴다
    </Label>
    <Link from={[50, 196]} to={[300, 196]} />
    <Link from={[130, 196]} to={[175, 238]} />
    <Link from={[175, 238]} to={[245, 238]} />
    <Link from={[245, 238]} to={[300, 196]} />
    <Commit x={50} y={196} name='A' />
    <Commit x={130} y={196} name='B' />
    <Commit x={175} y={238} name='C' tone='link' />
    <Commit x={245} y={238} name='D' tone='link' />
    <Commit x={300} y={196} name='M' tone='accent' />
  </Picture>
);
