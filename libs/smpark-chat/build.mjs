// 리소스 서버가 /smpChat/v1/ 에서 내려 줄 파일 둘을 묶는다.
//   chatService.js  사이트가 <script> 한 줄로 부르는 채팅창(src/widget)
//   chatManager.js  답하는 사람일 때만 chatService.js가 불러오는 화면(src/manager)
import { createHash } from 'node:crypto';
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

const bundle = (entry, file, options) =>
  build({
    entryPoints: [path.join(here, entry)],
    outfile: path.join(here, '../../dist/libs/smpark-chat', file),
    bundle: true,
    target: 'es2022',
    minify: true,
    // 한글을 \uXXXX로 바꾸지 않는다(서버가 utf-8이라고 알린다)
    charset: 'utf8',
    plugins: [cssAsText],
    logLevel: 'info',
    ...options,
  });

// import()로 불러오므로 모듈로 묶는다. 전역 이름을 만들지 않는다
await bundle('src/manager/main.ts', 'chatManager.js', { format: 'esm' });
const manager = await readFile(path.join(here, '../../dist/libs/smpark-chat/chatManager.js'));
const version = createHash('sha256').update(manager).digest('hex').slice(0, 8);

await bundle('src/widget/main.ts', 'chatService.js', {
  // 안에서 쓰는 이름이 붙인 사이트의 전역 이름과 겹치지 않게 함수로 감싼다
  format: 'iife',
  define: { MANAGER_VERSION: JSON.stringify(version) },
});
