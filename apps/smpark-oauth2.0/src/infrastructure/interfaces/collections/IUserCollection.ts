export interface IUserCollection {
  id: string;
  password: string;
  name: string;
  email: string;
  // 이메일 인증 여부. 이 필드가 생기기 전에 가입한 사용자 문서에는 없다.
  emailVerified?: boolean;
  // 이때까지 인증하지 않으면 TTL 인덱스가 계정을 지운다. 인증하면 없앤다
  unverifiedExpiresAt?: Date;
}
