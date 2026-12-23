import type * as ManagerFile from '../manager/main';

// 답하는 화면을 묶은 파일의 내용으로 만든 짧은 글자(build.mjs가 채운다)
declare const MANAGER_VERSION: string;

/**
 * 답하는 화면의 파일을 받는다. 방문자는 대부분 관리자가 아니라, 필요할 때만 받는다.
 * 주소에 버전을 적어, 채팅창은 새것인데 답하는 화면만 저장해 둔 옛것이 되지 않게 한다.
 */
export const importManager = (url: string) => {
  const file = new URL(
    `smpChat/v1/chatManager.js?v=${MANAGER_VERSION}`,
    `${url.replace(/\/+$/, '')}/`,
  );
  return import(file.href) as Promise<typeof ManagerFile>;
};
