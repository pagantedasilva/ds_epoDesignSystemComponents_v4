module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {},
  testMatch: ['**/__tests__/**/*.(unit|snapshot).test.ts?(x)'],
  moduleNameMapper: {
    // "^.+\\.(css|less|scss)$": "ts-jest"
    // '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/__mocks__/fileMock.ts',
    // '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['<rootDir>setupTests.ts'],
  snapshotSerializers: ['enzyme-to-json/serializer'],
  collectCoverageFrom: [
    'src/**/*.ts?(x)',
    '!src/index.ts?(x)',
    '!src/custom.d.ts',
    '!src/types/**',
    '!**/node_modules/**',
    '!lib/**',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: -10,
    },
  },
};
