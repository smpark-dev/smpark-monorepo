FROM node:26 AS base

WORKDIR /usr/src/oauth

# 의존성 설치 (node_modules 방식)
# - .yarnrc.yml에 nodeLinker: node-modules 설정이 있으므로 함께 복사해야 한다
# - --immutable: yarn.lock과 다르게 설치되려 하면 실패시켜 버전이 바뀌지 않게 한다
# - 실행 스크립트가 cross-env(devDependency)를 쓰므로 개발 의존성까지 설치한다
COPY package.json yarn.lock .yarnrc.yml ./
# Node 25부터 corepack이 Node에 기본으로 들어 있지 않아 따로 설치한다(버전 고정)
# 설치가 끝나면 같은 단계에서 yarn·npm 캐시를 지운다. node_modules만 있으면 실행되고,
# 캐시(약 870MB)가 이미지에 남으면 배포할 때마다 서버 디스크를 채운다.
RUN npm install -g corepack@0.37.0 && corepack enable && yarn install --immutable \
  && yarn cache clean --all && npm cache clean --force

# 설정 파일들
COPY apps/smpark-oauth2.0/nodemon.json ./
COPY apps/smpark-oauth2.0/*.config.js apps/smpark-oauth2.0/*.config.mjs ./
COPY tsconfig.base.json ./
COPY apps/smpark-oauth2.0/tsconfig*.json ./tsconfig/sub-config/
COPY apps/smpark-oauth2.0/swagger.yaml ./

FROM base AS production
# yarn·cross-env를 거치지 않고 node를 바로 실행한다(프로세스 1개, 종료 신호도 바로 받음).
# NODE_ENV는 아래 ENV로 정한다
COPY dist ./dist 
ENV NODE_ENV=production
EXPOSE 4000
# 관리자(root)가 아니라 이미지에 들어 있는 일반 사용자로 돌린다. 앱이 뚫려도 코드를 고치거나 프로그램을 깔지 못한다
# 로그 폴더만 쓸 수 있게 한다
RUN mkdir -p /usr/src/oauth-log && chown node:node /usr/src/oauth-log
USER node
CMD ["node", "dist/apps/smpark-oauth2.0/index.js"]

FROM base AS staging
COPY dist ./dist 
ENV NODE_ENV=staging
EXPOSE 4001
RUN mkdir -p /usr/src/oauth-log && chown node:node /usr/src/oauth-log
USER node
CMD ["node", "dist/apps/smpark-oauth2.0/index.js"]

FROM base AS development
ENV NODE_ENV=development
EXPOSE 4004
CMD ["yarn", "dev"]