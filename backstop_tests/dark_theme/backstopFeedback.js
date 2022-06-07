module.exports = {
	id: 'Feedback dark visual tests_',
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
			label: 'with info message',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--info&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with success message',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--success&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with warning message',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--warning&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with error message',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--error&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with link in message',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--link&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with autohide message after 12 seconds',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--autohide&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			delay: 12000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with long text',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--long-text&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with long text and no ellipsis',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--long-text-no-ellipsis&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with tooltip',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-feedback--tooltip&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/feedbackTooltipHover.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/feedback_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/feedback_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/feedback_test/html_report',
		ci_report: 'backstop_data/dark_theme/feedback_test/ci_report',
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
