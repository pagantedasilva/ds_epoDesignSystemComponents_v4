module.exports = {
	id: 'Checkbox dark visual tests',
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
			label: 'with default mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-checkbox--info&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with horizontal layout',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-checkbox--horizontal-layout&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after clicking custom icon',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-checkbox--custom-with-icons&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny', 'input[aria-checked="false"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after selecting nested group layout',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-checkbox--nested-group-layout&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny', '#root span:first-child'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'check if icons exist',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-checkbox--horizontal-layout&args=&viewMode=story',
			selectors: [
				'#root div:nth-child(3) div:nth-child(2) input',
				'#root div:nth-child(4) div:nth-child(3) input',
			],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: false,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/checkbox_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/checkbox_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/checkbox_test/html_report',
		ci_report: 'backstop_data/dark_theme/checkbox_test/ci_report',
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
