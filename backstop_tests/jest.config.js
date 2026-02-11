const { defaults } = require('jest-config');

module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(js?)$': 'babel-jest',
  },
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'js'],
  testMatch: ['<rootDir>/backstop_runner/**/*.test.js'],
};
