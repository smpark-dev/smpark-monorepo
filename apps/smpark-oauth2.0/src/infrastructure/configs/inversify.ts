import { Container } from 'inversify';

import ChatSiteController from '@adapters/clients/controllers/ChatSiteController';
import ClientsCredentialsController from '@adapters/clients/controllers/ClientsCredentialsController';
import ClientsRegistrationController from '@adapters/clients/controllers/ClientsRegistrationController';
import ClientsVerifierController from '@adapters/clients/controllers/ClientsVerifierController';
import CodeGenerationController from '@adapters/code/controllers/CodeGenerationController';
import JwksController from '@adapters/token/controllers/JwksController';
import TokenGenerationController from '@adapters/token/controllers/TokenGenerationController';
import UserAuthorizationController from '@adapters/user/controllers/UserAuthorizationController';
import UserEmailVerificationController from '@adapters/user/controllers/UserEmailVerificationController';
import UserInfoController from '@adapters/user/controllers/UserInfoController';
import UserLoginController from '@adapters/user/controllers/UserLoginController';
import UserLogoutController from '@adapters/user/controllers/UserLogoutController';
import UserRegistrationController from '@adapters/user/controllers/UserRegistrationController';
import CheckChatManagerUseCase from '@application/clients/usecases/CheckChatManagerUseCase';
import CompareScopeUseCase from '@application/clients/usecases/CompareScopeUseCase';
import GenerateClientCredentialsUseCase from '@application/clients/usecases/GenerateClientCredentialsUseCase';
import GetChatSiteUseCase from '@application/clients/usecases/GetChatSiteUseCase';
import GetMyClientUseCase from '@application/clients/usecases/GetMyClientUseCase';
import IssueChatTicketUseCase from '@application/clients/usecases/IssueChatTicketUseCase';
import NotifyChatManagersUseCase from '@application/clients/usecases/NotifyChatManagersUseCase';
import NotifyChatVisitorsUseCase from '@application/clients/usecases/NotifyChatVisitorsUseCase';
import SaveClientUseCase from '@application/clients/usecases/SaveClientUseCase';
import VerifyAuthorizationRequestUseCase from '@application/clients/usecases/VerifyAuthorizationRequestUseCase';
import IssueAuthorizationCodeUseCase from '@application/code/usecases/IssueAuthorizationCodeUseCase';
import BackgroundTasks from '@application/shared/services/BackgroundTasks';
import AccessTokenReader from '@application/token/services/AccessTokenReader';
import LoginTokenIssuer from '@application/token/services/LoginTokenIssuer';
import CheckLoginTokenUseCase from '@application/token/usecases/CheckLoginTokenUseCase';
import IssueTokenUseCase from '@application/token/usecases/IssueTokenUseCase';
import RevokeTokenUseCase from '@application/token/usecases/RevokeTokenUseCase';
import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import GetUserInfoUseCase from '@application/user/usecases/GetUserInfoUseCase';
import LoginUserUseCase from '@application/user/usecases/LoginUserUseCase';
import LogoutUserUseCase from '@application/user/usecases/LogoutUserUseCase';
import RegisterUserUseCase from '@application/user/usecases/RegisterUserUseCase';
import ResendVerificationEmailUseCase from '@application/user/usecases/ResendVerificationEmailUseCase';
import SaveAgreedScopeUseCase from '@application/user/usecases/SaveAgreedScopeUseCase';
import VerifyEmailUseCase from '@application/user/usecases/VerifyEmailUseCase';
import { TYPES } from '@constants/di';
import env from '@infrastructure/configs/env';
import MongoDB from '@infrastructure/database/MongoDB';
import Redis from '@infrastructure/database/Redis';
import CookieHandler from '@infrastructure/handlers/CookieHandler';
import ClientsRepository from '@infrastructure/repository/ClientsRepository';
import CodeRepository from '@infrastructure/repository/CodeRepository';
import EmailVerificationRepository from '@infrastructure/repository/EmailVerificationRepository';
import GrantRepository from '@infrastructure/repository/GrantRepository';
import LoginAttemptRedisRepository from '@infrastructure/repository/LoginAttemptRedisRepository';
import TokenRedisRepository from '@infrastructure/repository/TokenRedisRepository';
import TokenRepository from '@infrastructure/repository/TokenRepository';
import UserRepository from '@infrastructure/repository/UserRepository';
import Argon2PasswordService from '@infrastructure/services/Argon2PasswordService';
import EnvService from '@infrastructure/services/EnvService';
import HttpChatAlertService from '@infrastructure/services/HttpChatAlertService';
import UUIDv4Service from '@infrastructure/services/IUUIDv4Service';
import JsonWebTokenService from '@infrastructure/services/JsonWebTokenService';
import NodemailerMailService from '@infrastructure/services/NodemailerMailService';
import WinstonSecurityLogger from '@infrastructure/services/WinstonSecurityLogger';
import AuthBlockMiddleware from '@middleware/routeMiddleware/AuthBlockMiddleware';
import AuthenticationMiddleware from '@middleware/routeMiddleware/AuthenticationMiddleware';

const container = new Container();

const registerInfraServiceDependencies = (): void => {
  container.bind(TYPES.IArgon2PasswordService).to(Argon2PasswordService);
  container.bind(TYPES.IEnvService).to(EnvService);
  container.bind(TYPES.IJsonWebTokenService).to(JsonWebTokenService);
  container.bind(TYPES.IChatAlertService).to(HttpChatAlertService);
  container.bind(TYPES.IMailService).to(NodemailerMailService).inSingletonScope();
  container.bind(TYPES.ISecurityLogger).to(WinstonSecurityLogger).inSingletonScope();
  container.bind(TYPES.IUUIDv4Service).to(UUIDv4Service);
  container.bind(TYPES.ICookieHandler).to(CookieHandler);
  container.bind(TYPES.env).toConstantValue(env);
};

const registerRepositoryDependencies = (): void => {
  // clients
  container.bind(TYPES.IClientsRepository).to(ClientsRepository);
  container.bind(TYPES.IEmailVerificationRepository).to(EmailVerificationRepository);
  container.bind(TYPES.IGrantRepository).to(GrantRepository);
  // code
  container.bind(TYPES.ICodeRepository).to(CodeRepository);
  // token
  container.bind(TYPES.ITokenRepository).to(TokenRepository);
  container.bind(TYPES.ITokenRedisRepository).to(TokenRedisRepository);
  container.bind(TYPES.ILoginAttemptRepository).to(LoginAttemptRedisRepository);
  // user
  container.bind(TYPES.IUserRepository).to(UserRepository);
};

const registerUseCaseDependencies = (): void => {
  // clients
  container.bind(GenerateClientCredentialsUseCase).toSelf();
  container.bind(GetUserInfoUseCase).toSelf();
  container.bind(GetMyClientUseCase).toSelf();
  container.bind(SaveClientUseCase).toSelf();
  container.bind(GetChatSiteUseCase).toSelf();
  container.bind(CheckChatManagerUseCase).toSelf();
  container.bind(IssueChatTicketUseCase).toSelf();
  // 마지막으로 메일을 보낸 때를 기억하므로 하나만 만든다
  container.bind(NotifyChatManagersUseCase).toSelf().inSingletonScope();
  container.bind(NotifyChatVisitorsUseCase).toSelf().inSingletonScope();
  container.bind(VerifyAuthorizationRequestUseCase).toSelf();
  container.bind(CompareScopeUseCase).toSelf();

  // code
  container.bind(IssueAuthorizationCodeUseCase).toSelf();

  // token
  container.bind(IssueTokenUseCase).toSelf();
  container.bind(RevokeTokenUseCase).toSelf();
  container.bind(LogoutUserUseCase).toSelf();
  container.bind(CheckLoginTokenUseCase).toSelf();
  container.bind(LoginTokenIssuer).toSelf();
  container.bind(AccessTokenReader).toSelf();

  // user: 인터페이스 없이 클래스로 등록한다(구현이 하나뿐이고 바꿔 끼울 일이 없다)
  container.bind(RegisterUserUseCase).toSelf();
  // 가짜 해시를 한 번만 만들도록 하나의 인스턴스를 공유한다
  container.bind(LoginUserUseCase).toSelf().inSingletonScope();
  container.bind(SaveAgreedScopeUseCase).toSelf();
  container.bind(VerifyEmailUseCase).toSelf();
  container.bind(ResendVerificationEmailUseCase).toSelf();
  container.bind(EmailVerificationSender).toSelf();
  // 남은 일을 한곳에서 기다릴 수 있게 하나만 만든다
  container.bind(BackgroundTasks).toSelf().inSingletonScope();
  // clients
  // code
  // token
  // user
};

const registerControllerDependencies = (): void => {
  // clients
  container.bind(TYPES.IClientsCredentialsController).to(ClientsCredentialsController);
  container.bind(TYPES.IClientsRegistrationController).to(ClientsRegistrationController);
  container.bind(TYPES.IClientsVerifierController).to(ClientsVerifierController);
  container.bind(TYPES.IChatSiteController).to(ChatSiteController);
  // code
  container.bind(TYPES.ICodeGenerationController).to(CodeGenerationController);
  // token
  container.bind(TYPES.ITokenGenerationController).to(TokenGenerationController);
  container.bind(TYPES.IJwksController).to(JwksController);
  // user
  container.bind(TYPES.IUserAuthorizationController).to(UserAuthorizationController);
  container.bind(TYPES.IUserLoginController).to(UserLoginController);
  container.bind(TYPES.IUserEmailVerificationController).to(UserEmailVerificationController);
  container.bind(TYPES.IUserLogoutController).to(UserLogoutController);
  container.bind(TYPES.IUserInfoController).to(UserInfoController);
  container.bind(TYPES.IUserRegistrationController).to(UserRegistrationController);
};

const registerMongoDependencies = (dbURL: string, dbName: string): void => {
  container.bind(TYPES.DbURL).toConstantValue(dbURL);
  container.bind(TYPES.DbName).toConstantValue(dbName);
  container.bind(MongoDB).toSelf().inSingletonScope();
};

const registerRedisDependencies = (redisURL: string): void => {
  container.bind(TYPES.RedisURL).toConstantValue(redisURL);
  container.bind(Redis).toSelf().inSingletonScope();
};

const registerMiddlewareDependencies = (): void => {
  container.bind(TYPES.IAuthBlockMiddleware).to(AuthBlockMiddleware);
  container.bind(TYPES.IAuthenticationMiddleware).to(AuthenticationMiddleware);
};

const registerAllDependencies = (dbURL: string, dbName: string, redisURL: string): void => {
  registerControllerDependencies();
  registerMiddlewareDependencies();
  registerMongoDependencies(dbURL, dbName);
  registerRedisDependencies(redisURL);
  registerRepositoryDependencies();
  registerInfraServiceDependencies();
  registerUseCaseDependencies();
};

export { container, registerAllDependencies };
