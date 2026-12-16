export interface IUserCollection {
  id: string;
  password: string;
  name: string;
  email: string;
  agreedScope?: { id: boolean; email: boolean; name: boolean };
  // 이메일 인증 여부. 이 필드가 생기기 전에 가입한 사용자 문서에는 없다.
  emailVerified?: boolean;
}
