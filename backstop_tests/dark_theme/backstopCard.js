module.exports = {
	id: 'Card dark visual tests_',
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
			label: 'simple card',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--simple-card&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with no header',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--no-header&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with thumbnail and call to action',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--card-with-thumbnail-and-call-to-action&args=&viewMode=story',
			removeSelectors: ['div img'],
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with scroll and custom icon after unchecking checkboxes 2, 4 and 5',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--scroll-and-custom-icon&args=&viewMode=story',
			selectors: ['#root'],
			clickSelector: [
				'[data-testid=WbSunnyIcon]',
				'input[name="test-name-1"]',
				'input[name="test-name-3"]',
				'input[name="test-name-4"]',
			],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with expanded mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--expanded&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with custom background',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--custom-background&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with no separator',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--no-separator&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with predefined filter after highlighting burger',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--card-with-predefined-filter&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'span[title="Highlight burger"]'],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with highlight filter after searching bmw',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-card--card-with-highlight-filter&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			keyPressSelectors: [{ selector: 'input[placeholder="Search"]', keyPress: 'bmw' }],
			postInteractionWait: 3000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/card_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/card_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/card_test/html_report',
		ci_report: 'backstop_data/dark_theme/card_test/ci_report',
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
