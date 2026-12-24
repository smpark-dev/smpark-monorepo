import dotenv from 'dotenv';

// quiet: dotenv 17부터 읽을 때마다 안내 문구를 출력한다. 로그가 지저분해져 끈다
if (process.env.NODE_ENV === 'production') {
  dotenv.config({ path: 'apps/smpark-resource/.env.production', quiet: true });
} else if (process.env.NODE_ENV === 'staging') {
  dotenv.config({ path: 'apps/smpark-resource/.env.staging', quiet: true });
} else {
  dotenv.config({ path: 'apps/smpark-resource/.env.development', quiet: true });
}

const env = {
  nodeEnv: process.env.NODE_ENV as string,
  port: process.env.APP_PORT as string,
  // 인증 서버의 공개키 주소(JWKS). 배포에서는 Docker 내부 주소(http://oauth:<포트>/...)를 쓴다
  oauthJwksUri: process.env.OAUTH_JWKS_URI as string,
  // access 토큰의 발급자(iss). 인증 서버의 OAUTH_ISSUER와 같아야 한다
  oauthIssuer: process.env.OAUTH_ISSUER as string,
  // 공부 기록: 저장할 DB와, 이 기능을 쓸 수 있는 앱(space)의 client_id. 하나라도 없으면 기능을 끈다
  studyMongoUri: process.env.STUDY_MONGO_DATABASE_URI,
  studyMongoName: process.env.STUDY_MONGO_DATABASE_NAME,
  studyClientId: process.env.STUDY_CLIENT_ID,
  // 구글·깃허브 로그인의 증명서를 확인할 space의 공개키. 없으면 smpark 계정만 받는다
  studySpacePublicKey: process.env.STUDY_SPACE_PUBLIC_KEY,
  // 주인만 보는 면접 노트을 볼 계정(토큰의 sub). 없으면 아무에게도 보이지 않는다
  studyOwnerSub: process.env.STUDY_OWNER_SUB,
};

export default env;
