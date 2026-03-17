const { defaults } = require('jest-config');

/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js?)$': 'babel-jest',
  },
  testPathIgnorePatterns: ['/node_modules/', '/lib/', 'test-utils.tsx'],
  testRegex: String.raw`(/test/.*|\.(test|spec))\.(ts|tsx|js)$`,
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
  moduleNameMapper: {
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
