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
};

export default env;
