module.exports = {
	id: 'Skeleton dark visual tests_',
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
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-skeleton--info&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with animated mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-skeleton--animated&args=&viewMode=story',
			readySelector: ['div[testid=loader]'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectors: ['div[testid=loader]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 11,
			requireSameDimensions: true,
		},
		{
			label: 'with different shapes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-skeleton--shapes&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with different combinations',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-skeleton--combinations&args=&viewMode=story',
			selectors: [
				'#theme-switcher-control > div > div:nth-child(3)',
				'#theme-switcher-control > div > div:nth-child(4)',
			],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 10,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/skeleton_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/skeleton_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/skeleton_test/html_report',
		ci_report: 'backstop_data/dark_theme/skeleton_test/ci_report',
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
