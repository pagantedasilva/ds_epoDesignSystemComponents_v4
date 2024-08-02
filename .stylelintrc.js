module.exports = {
  extends: 'stylelint-config-recommended',
  ignoreFiles: [
    '**/coverage/**',
    '**/lib/**',
    '**/node_modules/**',
    '**/*.md',
    '**/.storybook/**',
    '**/codepoints/**',
    '**/docs/**',
    '**/config-files/**',
    '**/Components/**/*.scss',
    '**/__tests__/**',
  ],
  plugins: ['stylelint-scss'],
  rules: {
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
  },
};
