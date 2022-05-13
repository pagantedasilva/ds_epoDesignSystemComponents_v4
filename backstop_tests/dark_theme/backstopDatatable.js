module.exports = {
	id: 'DataTable dark visual tests_',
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
			label: 'sorted by year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--sort&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'th:nth-child(2) span:nth-child(2)'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'after selecting filters',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--filter&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			keyPressSelectors: [
				{
					selector: "input[placeholder='Year contains']",
					keyPress: '1',
				},
				{
					selector: "input[placeholder='Brand contains']",
					keyPress: 'a',
				},
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with expand option',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--expand&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody tr:nth-child(2) td:nth-child(1) button:nth-child(1)'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with template',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--template&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with selection with checkboxes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--selection-checkbox&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tbody tr:nth-child(2)',
				'tbody tr:nth-child(5)',
				'tbody tr:nth-child(6)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with selection with radio',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--selection-radio&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody tr:nth-child(4)'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with responsive columns width with boundaries',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--responsive-columns-width-with-boundaries&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'hiding column year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--hiding&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', '.icon-keyboard_arrow_down', '#bui5val-1', 'tbody tr:nth-child(3)'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with row groups',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--row-groups&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with row span groups',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--row-span-groups&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with export button',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--export&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with paginator and drag and drop',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=information-datatable--paginator&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', '.icon-navigate_next'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/datatable_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/datatable_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/datatable_test/html_report',
		ci_report: 'backstop_data/dark_theme/datatable_test/ci_report',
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
