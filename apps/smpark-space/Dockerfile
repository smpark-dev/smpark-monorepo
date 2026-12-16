FROM node:20.14.0 AS base

WORKDIR /usr/src/space

# 의존성 설치 (node_modules 방식)
# - .yarnrc.yml에 nodeLinker: node-modules 설정이 있으므로 함께 복사해야 한다
# - --immutable: yarn.lock과 다르게 설치되려 하면 실패시켜 버전이 바뀌지 않게 한다
# - 실행 스크립트가 cross-env(devDependency)를 쓰므로 개발 의존성까지 설치한다
COPY package.json yarn.lock .yarnrc.yml ./
RUN corepack enable && yarn install --immutable

# 설정 파일들
COPY apps/smpark-space/*.config.js apps/smpark-space/*.config.mjs ./
COPY nx.json ./
COPY tsconfig.base.json ./
COPY apps/smpark-space/tsconfig*.json ./tsconfig/sub-config/

FROM base AS staging

COPY apps/smpark-space/.next ./.next
COPY apps/smpark-space/public ./public


ENV NODE_ENV=staging
EXPOSE 3001
CMD ["yarn", "smpark-space:staging"]

FROM base AS production

COPY apps/smpark-space/.next ./.next
COPY apps/smpark-space/public ./public


ENV NODE_ENV=production
EXPOSE 3000
CMD ["yarn", "smpark-space:prod"]
