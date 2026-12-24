import { Router } from 'express';

import { TYPES } from '@constants/di';
import { container } from '@infrastructure/configs/inversify';
import dynamicCSPMiddleware from '@middleware/routeMiddleware/dynamicCSPMiddleware';

const clientsCredentialsController = container.get(TYPES.IClientsCredentialsController);
const clientsRegistrationController = container.get(TYPES.IClientsRegistrationController);
const clientsVerifierController = container.get(TYPES.IClientsVerifierController);
const authenticationMiddleware = container.get(TYPES.IAuthenticationMiddleware);
const userLoginController = container.get(TYPES.IUserLoginController);
const userAuthorizationController = container.get(TYPES.IUserAuthorizationController);
const codeGenerationController = container.get(TYPES.ICodeGenerationController);
const tokenGenerationController = container.get(TYPES.ITokenGenerationController);
const chatSiteController = container.get(TYPES.IChatSiteController);
const userInfoController = container.get(TYPES.IUserInfoController);

const oauth = Router();

oauth.get(
  '/register',
  authenticationMiddleware.handle,
  clientsRegistrationController.renderClientRegisterPage,
);

oauth.put(
  '/register',
  authenticationMiddleware.handle,
  clientsRegistrationController.registerClientsDetail,
);

oauth.patch(
  '/credential',
  authenticationMiddleware.handle,
  clientsCredentialsController.generateCredentials,
);

// 순서: 앱 검증 → 로그인 확인 → 동의.
// 등록되지 않은 앱이나 잘못된 redirect_uri는 로그인 화면을 보여 주기 전에 오류로 알린다
// (RFC 6749 4.1.2.1). 예전에는 로그인부터 받아서, 없는 앱인데도 비밀번호를 입력한 뒤에야 오류를 알았다.
oauth.get(
  '/authorize',
  clientsVerifierController.verifyOauthRequest,
  authenticationMiddleware.handle,
  dynamicCSPMiddleware,
  clientsVerifierController.compareScope,
);

oauth.post(
  '/authorize',
  clientsVerifierController.verifyOauthRequest,
  userLoginController.authorizeUserLogin.bind(userLoginController),
);

oauth.post(
  '/consent',
  authenticationMiddleware.handle,
  userAuthorizationController.updateUserAgreedScope,
  codeGenerationController.generateCode,
);

oauth.post('/token', tokenGenerationController.issueToken);

// 토큰 폐기(RFC 7009): 앱이 로그아웃할 때 refresh 토큰을 보낸다
oauth.post('/revoke', tokenGenerationController.revokeToken);

// 사용자 정보(OIDC UserInfo와 같은 방식): access 토큰 주인의 정보 중 동의한 항목만
oauth.get('/userinfo', userInfoController.getUserInfo);

// 채팅 서버가 묻는다: 채팅을 쓰는 사이트인지, 이 토큰의 주인이 답하는 사람인지
oauth.get('/chat/sites/:clientId', chatSiteController.getSite);
oauth.get('/chat/manager', chatSiteController.checkManager);
// 서버가 없는 사이트의 채팅 관리자가 로그인하러 온다
oauth.get(
  '/chat/login',
  chatSiteController.verifyLogin,
  authenticationMiddleware.handle,
  chatSiteController.login,
);

export default oauth;
