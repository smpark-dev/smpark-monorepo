import dotenv from 'dotenv';

if (process.env.NODE_ENV === 'production') {
  dotenv.config({ path: 'apps/smpark-resource/.env.production' });
} else if (process.env.NODE_ENV === 'staging') {
  dotenv.config({ path: 'apps/smpark-resource/.env.staging' });
} else {
  dotenv.config({ path: 'apps/smpark-resource/.env.development' });
}

const env = {
  nodeEnv: process.env.NODE_ENV as string,
  port: process.env.APP_PORT as string,
  mongoDBUri: process.env.MONGO_DATABASE_URI as string,
  mongoDBName: process.env.MONGO_DATABASE_NAME as string,
  // 인증 서버의 공개키 주소(JWKS). 배포에서는 Docker 내부 주소(http://oauth:<포트>/...)를 쓴다
  oauthJwksUri: process.env.OAUTH_JWKS_URI as string,
  // access 토큰의 발급자(iss). 인증 서버의 OAUTH_ISSUER와 같아야 한다
  oauthIssuer: process.env.OAUTH_ISSUER as string,
};

export default env;
