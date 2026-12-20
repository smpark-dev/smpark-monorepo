import { Router } from 'express';

import { container } from '@infrastructure/configs/inversify';
import dynamicCSPMiddleware from '@middleware/routeMiddleware/dynamicCSPMiddleware';

import type { IClientsCredentialsController } from '@adapters/clients/interfaces/controllers/IClientsCredentialsController';
import type { IClientsRegistrationController } from '@adapters/clients/interfaces/controllers/IClientsRegistrationController';
import type { IClientsVerifierController } from '@adapters/clients/interfaces/controllers/IClientsVerifierController';
import type { ICodeGenerationController } from '@adapters/code/interfaces/ICodeGenerationController';
import type { ITokenGenerationController } from '@adapters/token/interfaces/ITokenGenerationController';
import type { IUserAuthorizationController } from '@adapters/user/interfaces/controllers/IUserAuthorizationController';
import type { IUserLoginController } from '@adapters/user/interfaces/controllers/IUserLoginController';
import type { IAuthenticationMiddleware } from '@middleware/interfaces/routeMiddleware/IAuthenticationMiddleware';

const clientsCredentialsController = container.get<IClientsCredentialsController>(
  'IClientsCredentialsController',
);
const clientsRegistrationController = container.get<IClientsRegistrationController>(
  'IClientsRegistrationController',
);
const clientsVerifierController = container.get<IClientsVerifierController>(
  'IClientsVerifierController',
);
const authenticationMiddleware = container.get<IAuthenticationMiddleware>(
  'IAuthenticationMiddleware',
);
const userLoginController = container.get<IUserLoginController>('IUserLoginController');
const userAuthorizationController = container.get<IUserAuthorizationController>(
  'IUserAuthorizationController',
);
const codeGenerationController = container.get<ICodeGenerationController>(
  'ICodeGenerationController',
);
const tokenGenerationController = container.get<ITokenGenerationController>(
  'ITokenGenerationController',
);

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

export default oauth;
