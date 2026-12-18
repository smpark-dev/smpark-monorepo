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
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../coverage/apps/smpark-space',
};
