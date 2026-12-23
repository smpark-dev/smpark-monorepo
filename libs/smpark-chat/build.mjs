// 방문자 채팅창(src/widget)을 <script> 한 줄로 부를 수 있는 파일 하나로 묶는다.
// 리소스 서버가 /smpChat/v1/chatService.js 로 내려 준다.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { build, transform } from 'esbuild';

const here = import.meta.dirname;

// CSS도 줄여서 글자로 넣는다. 붙이는 사이트가 CSS 파일을 따로 부르지 않아도 된다
const cssAsText = {
  name: 'css-as-text',
  setup: ({ onLoad }) =>
    onLoad({ filter: /\.css$/ }, async ({ path: file }) => {
      const { code } = await transform(await readFile(file, 'utf8'), {
        loader: 'css',
        minify: true,
        target: 'es2022',
      });
      return { contents: code, loader: 'text' };
    }),
};

await build({
  entryPoints: [path.join(here, 'src/widget/main.ts')],
  outfile: path.join(here, '../../dist/libs/smpark-chat/chatService.js'),
  bundle: true,
  // 안에서 쓰는 이름이 붙인 사이트의 전역 이름과 겹치지 않게 함수로 감싼다
  format: 'iife',
  target: 'es2022',
  minify: true,
  // 한글을 \uXXXX로 바꾸지 않는다(서버가 utf-8이라고 알린다)
  charset: 'utf8',
  plugins: [cssAsText],
  logLevel: 'info',
});
