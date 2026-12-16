FROM node:20.14.0 AS base

WORKDIR /usr/src/resource

# 의존성 설치 (node_modules 방식)
# - .yarnrc.yml에 nodeLinker: node-modules 설정이 있으므로 함께 복사해야 한다
# - --immutable: yarn.lock과 다르게 설치되려 하면 실패시켜 버전이 바뀌지 않게 한다
# - 실행 스크립트가 cross-env(devDependency)를 쓰므로 개발 의존성까지 설치한다
COPY package.json yarn.lock .yarnrc.yml ./
RUN corepack enable && yarn install --immutable

# 설정 파일들
COPY apps/smpark-resource/*.config.js apps/smpark-resource/*.config.mjs ./
COPY tsconfig.base.json ./
COPY apps/smpark-resource/tsconfig*.json ./tsconfig/sub-config/

FROM base AS production

COPY dist ./dist 
ENV NODE_ENV=production
EXPOSE 5000
CMD ["yarn", "smpark-resource:prod"]

FROM base AS staging

COPY dist ./dist 
ENV NODE_ENV=staging
EXPOSE 5001  
CMD ["yarn", "smpark-resource:staging"]

FROM base AS development

ENV NODE_ENV=development
EXPOSE 5005
CMD ["yarn", "dev"]