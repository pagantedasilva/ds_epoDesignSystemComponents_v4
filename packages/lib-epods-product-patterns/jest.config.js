const { defaults } = require('jest-config');

/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js?)$': 'babel-jest',
  },
  testPathIgnorePatterns: ['/node_modules/', '/lib/', 'test-utils.tsx'],
  testRegex: '(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$',
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
  moduleNameMapper: {
    '^.+\\.(css|less|scss)$': 'ts-jest',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.ts',
    '^.+\\.svg$': '<rootDir>/svgTransform.js',
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['./setup-jest.js'],
  reporters: [
    'default',
    [
      '../../node_modules/jest-html-reporter',
      {
        dateFormat: 'dd-mm-yyyy HH:MM:ss',
        outputPath: 'test_results/jest-tests-report.html',
        pageTitle: 'Jest Unit Tests Report',
        sort: 'titleAsc',
      },
    ],
  ],
};

module.exports = config;
