module.exports = {
	id: 'Datatree dark visual tests_',
	viewports: [
		{
			label: 'XS',
			width: 320,
			height: 480,
		},
		{
			label: 'SM',
			width: 576,
			height: 667,
			deviceScaleFactor: 2.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
		},
		{
			label: 'MD',
			width: 768,
			height: 1024,
		},
		{
			label: 'LG',
			width: 960,
			height: 1280,
			deviceScaleFactor: 1.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
		},
		{
			label: 'XL2',
			width: 1920,
			height: 1080,
		},
	],
	onBeforeScript: 'puppet/onBefore.js',
	onReadyScript: 'puppet/onReady.js',
	scenarios: [
		{
			label: 'with reorderable columns',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--reorderable-columns&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'.pi-chevron-right',
				'#root tr:nth-child(2) > td:nth-child(1) > button[type="button"] > i',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with responsive templating',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--templating&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'.pi-chevron-right',
				'#root tr:nth-child(2) > td:nth-child(1) > button[type="button"] > i',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with paginator changed page',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--paginator&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', '.icon-navigate_next'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'after sorting',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--sort&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'th:nth-child(2) > span.p-sortable-column-icon'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'after applying filters',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--filter&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', '.p-treetable-toggler'],
			keyPressSelectors: [{ selector: "input[placeholder='Year contains']", keyPress: '1' }],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with column group',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatree--column-group&args=&viewMode=story',
			selectors: ['.p-treetable.p-component'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/datatree_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/datatree_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/datatree_test/html_report',
		ci_report: 'backstop_data/dark_theme/datatree_test/ci_report',
	},
	report: ['browser'],
	engine: 'puppeteer',
	engineOptions: {
		args: ['--no-sandbox'],
	},
	asyncCaptureLimit: 5,
	asyncCompareLimit: 50,
	debug: false,
	debugWindow: false,
};
