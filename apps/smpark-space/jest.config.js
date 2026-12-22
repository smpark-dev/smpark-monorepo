// jest.config.js
module.exports = {
  displayName: 'smpark-space',
  preset: '../../jest.preset.js',
  // jsdom 패키지가 설치돼 있지 않다. 지금 테스트는 서버 코드(NextAuth 콜백)뿐이라 node로 충분하다.
  // 컴포넌트 테스트를 추가할 때 jest-environment-jsdom을 설치하고 파일별로 지정한다.
  testEnvironment: 'node',
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
    '^.+\\.[tj]sx?$': ['babel-jest', { presets: ['@nx/next/babel'] }],
  },
  // jose는 ES 모듈로만 배포돼서 함께 변환한다
  transformIgnorePatterns: ['/node_modules/(?!jose/)'],
  // .mdx는 위의 파일 변환(@nx/react/plugins/jest)이 파일 이름 문자열로 바꿔 준다.
  // 테스트는 콘텐츠의 데이터(질문 등)만 검사하고, 본문 렌더링은 빌드에서 확인한다.
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'mdx'],
  moduleNameMapper: {
    // 빌드할 때만 쓰는 표시라 테스트에서는 빈 파일로 둔다
    '^server-only$': '<rootDir>/../../node_modules/server-only/empty.js',
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@content/(.*)$': '<rootDir>/content/$1',
  },
  coverageDirectory: '../../coverage/apps/smpark-space',
};
