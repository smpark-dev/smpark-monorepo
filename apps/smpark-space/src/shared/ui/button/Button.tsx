type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

// 화면 읽기 프로그램은 버튼 안의 글자를 읽는다. 글자 없이 그림만 넣을 때는 aria-label을 적는다
export const Button = ({ type = 'button', children, ...props }: ButtonProps) => (
  <button type={type} {...props}>
    {children}
  </button>
);
