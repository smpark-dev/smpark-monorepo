// ESLint 설정 (smpark-oauth2.0)
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import baseConfig from '../../eslint.config.mjs';
import { serverConfig } from '../../tools/eslint/serverConfig.mjs';

export default [
  ...baseConfig,
  ...serverConfig({
    appDir: path.dirname(fileURLToPath(import.meta.url)),
    pathGroups: [
      { pattern: 'react*', group: 'builtin' },
      { pattern: '@/**', group: 'internal' },
      { pattern: '@*/**', group: 'internal' },
    ],
  }),
];
