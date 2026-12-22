// 빌드한 페이지마다 처음에 받는 자바스크립트의 크기(압축)를 재고, 한도를 넘으면 실패한다.
// 모든 장의 데이터가 브라우저로 새어 장마다 1MB를 넘게 받던 일이 다시 생기지 않게 막는다.
// 사용: node apps/smpark-space/scripts/check-js-size.mjs (빌드한 뒤에)
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const LIMIT_KB = 250;

const nextDir = path.join(import.meta.dirname, '../.next');
const pagesDir = path.join(nextDir, 'server/app');

const sizes = new Map();
const sizeOf = (file) => {
  if (!sizes.has(file)) sizes.set(file, gzipSync(readFileSync(path.join(nextDir, file))).length);
  return sizes.get(file);
};

const pages = globSync('**/*.html', { cwd: pagesDir }).map((page) => {
  const html = readFileSync(path.join(pagesDir, page), 'utf8');
  const files = new Set(
    [...html.matchAll(/\/_next\/(static\/[^"\\?]+\.js)/g)].map(([, file]) => file),
  );
  const bytes = [...files].reduce((sum, file) => sum + sizeOf(file), 0);
  return { page, kb: Math.round(bytes / 1024) };
});

const largest = pages.toSorted((a, b) => b.kb - a.kb)[0];
// 폴더 모양이 바뀌어 아무것도 재지 못했는데 통과하는 일을 막는다
if (!largest?.kb) throw new Error(`잴 페이지가 없습니다. 먼저 빌드하세요: ${pagesDir}`);

const over = pages.filter(({ kb }) => kb > LIMIT_KB);
if (over.length > 0) {
  over.slice(0, 5).forEach(({ page, kb }) => console.error(`${page}: ${kb}KB`));
  console.error(`자바스크립트가 한도(${LIMIT_KB}KB)를 넘은 페이지가 ${over.length}개입니다.`);
  process.exit(1);
}
console.log(
  `페이지 ${pages.length}개 통과. 가장 큰 페이지: ${largest.page} ${largest.kb}KB / ${LIMIT_KB}KB`,
);
