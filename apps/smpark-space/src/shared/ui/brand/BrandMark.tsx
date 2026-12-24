import Link from 'next/link';

// 세 줄 글자 로고. 로그인 서버(smpark-login) 화면과 같은 모양이라 smpark 서비스가 한 브랜드로 보인다.
// 대문자 + 넓은 자간 + Inconsolata는 옛 홈페이지부터 이어 온 인상이라 그대로 둔다.
// 휴대폰에서는 메뉴가 한 줄에 들어가게 자간만 좁힌다.
export const BrandMark = () => {
  return (
    <Link
      href='/'
      aria-label="smpark's space 홈"
      className='block font-inconsolata text-[13px] font-bold uppercase leading-4 tracking-[0.38rem] text-text hover:text-link max-sm:tracking-[0.1rem]'
    >
      web
      <br />
      developer
      <br />
      smpark
    </Link>
  );
};
