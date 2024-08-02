const components = ['appNumber', 'badge'];

// bsTestsScenarios['appNumber'].id;

// bsTestsScenarios['appNumber'].scenarios;

const bsTestsScenarios = {
  appNumber: [
    {
      id: 'Applicationumber visual dark tests',
      scenarios: [
        { label: 'open dropdown button', selectors: 'bla', url: 'test' },
        { label: 'open dropdown button 2', selectors: 'bla', url: 'test' },
      ],
    },
    {
      id: 'Applicationumber visual light tests',
      scenarios: [
        { label: 'open dropdown button', selectors: 'bla', url: 'test' },
        { label: 'open dropdown button 2', selectors: 'bla', url: 'test' },
      ],
    },
  ],
  badge: {
    id: 'Badge visual light tests',
    scenarios: ['different themes'],
  },
};

function getComponentId(componentName) {
  return bsTestsScenarios[componentName].id;
}

// function getScenarioLabel = (component: String) => {}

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
npx backstop test --config=backstop_tests\light_theme\backstopHeadernext.js --filter=checkboxes

 */
