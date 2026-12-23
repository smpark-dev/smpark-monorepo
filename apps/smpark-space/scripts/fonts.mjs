// 본문 글꼴(Noto Sans KR)을 사이트에서 쓰는 글자만 담아 작게 만든다.
// 전체 글꼴은 굵기 하나에 6MB라, 다 받기 전에 다른 글꼴로 보이다가 바뀌는 일이 생긴다.
//
// 글꼴 다시 만들기: node apps/smpark-space/scripts/fonts.mjs
// 빠진 글자가 없는지 확인: node apps/smpark-space/scripts/fonts.mjs --check
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const appDir = path.join(import.meta.dirname, '..');
const fontsDir = path.join(appDir, 'src/shared/fonts/noto');
const charsFile = path.join(fontsDir, 'chars.txt');

// 화면에 나올 수 있는 글자를 모두 모은다. 주석의 글자도 들어가지만 몇 자 되지 않는다
const files = [
  ...globSync('{app,src,content}/**/*.{ts,tsx,mdx}', { cwd: appDir }),
  // 채팅창의 글자
  ...globSync('../../libs/smpark-chat/src/{manager,widget}/*.{ts,tsx}', { cwd: appDir }),
];
const used = new Set(files.flatMap((file) => [...readFileSync(path.join(appDir, file), 'utf8')]));
// 자판으로 치는 기본 글자(영문·숫자·기호)는 쓰지 않아도 넣는다. 답과 메모에 쓸 수 있다
for (let code = 0x20; code < 0x7f; code += 1) used.add(String.fromCharCode(code));
const chars = [...used].filter((char) => char >= ' ').sort();

if (process.argv.includes('--check')) {
  const built = new Set(readFileSync(charsFile, 'utf8'));
  const missing = chars.filter((char) => !built.has(char));
  if (missing.length > 0) {
    console.error(`글꼴에 없는 글자가 있습니다: ${missing.join(' ')}`);
    console.error('node apps/smpark-space/scripts/fonts.mjs 를 돌려 글꼴을 다시 만드세요.');
    process.exit(1);
  }
  console.log(`글자 ${chars.length}개가 모두 글꼴에 있습니다.`);
} else {
  const { default: subsetFont } = await import('subset-font');
  for (const weight of [400, 700]) {
    // 브라우저가 아닌 이름으로 물으면 조각내지 않은 ttf 주소를 준다
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}`,
      { headers: { 'User-Agent': 'font-subset' } },
    ).then((response) => response.text());
    const [url] = css.match(/https:[^)]+\.ttf/) ?? [];
    if (!url) throw new Error(`글꼴 주소를 찾지 못했습니다(굵기 ${weight}).`);
    const font = Buffer.from(await (await fetch(url)).arrayBuffer());
    const subset = await subsetFont(font, chars.join(''), { targetFormat: 'woff2' });
    writeFileSync(path.join(fontsDir, `noto-sans-kr-${weight}.woff2`), subset);
    console.log(`굵기 ${weight}: ${Math.round(subset.length / 1024)}KB`);
  }
  writeFileSync(charsFile, chars.join(''));
  console.log(`글자 ${chars.length}개를 담았습니다.`);
}
