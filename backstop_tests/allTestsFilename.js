function getComponentId(componentName) {
  return bsTestsScenarios[componentName].id;
}

module.exports = {
  getComponentId,
  // baseUrl: 'https://pages.git.epo.org/web/ds_epoDesignSystemComponents/', //PROD
  baseUrl: 'https://designsystem.internal.epo.org/sites/storybook-v3/', //EXTERNAL
  // baseUrl: 'http://localhost:59922/', //local
};

/*

// generate a report with comparison between reference and test screenshots
npx backstop test --config=backstop_tests/backstopAllThemeTests.js

// other examples for a specific test
npx backstop test --config=backstop_tests/light_theme/backstopHeadernext.js --filter=first

 */
