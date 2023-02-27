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
	// baseUrl: 'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/', //PROD
	baseUrl: 'http://localhost:63356/', //local
};
