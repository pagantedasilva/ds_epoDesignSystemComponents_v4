module.exports = {
	id: 'Contextmenu dark visual tests',
	viewports: [
		{
			label: 'XS',
			width: 320,
			height: 480,
		},
		// {
		// 	label: 'SM',
		// 	width: 576,
		// 	height: 667,
		// 	deviceScaleFactor: 2.0,
		// 	pageScaleFactor: 1.0,
		// 	mobile: true,
		// 	userAgent:
		// 		'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
		// },
		// {
		// 	label: 'MD',
		// 	width: 768,
		// 	height: 1024,
		// },
		// {
		// 	label: 'LG',
		// 	width: 960,
		// 	height: 1280,
		// 	deviceScaleFactor: 1.0,
		// 	pageScaleFactor: 1.0,
		// 	mobile: true,
		// 	userAgent:
		// 		'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
		// },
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
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=overlays-contextmenu--info&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny'],
			postInteractionWait: 3000,
			rightClickSelector: '.react-contextmenu-wrapper',
			postInteractionWait: 3000,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with nested mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=overlays-contextmenu--nested&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny'],
			postInteractionWait: 3000,
			rightClickSelector: '.react-contextmenu-wrapper',
			postInteractionWait: 3000,
			// clickSelector: '.react-contextmenu-item.react-contextmenu-item--selected',
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with nested components',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=overlays-contextmenu--nested-components&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny'],
			postInteractionWait: 3000,
			rightClickSelector: '.react-contextmenu-wrapper',
			postInteractionWait: 3000,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with nested disabled',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=overlays-contextmenu--nested-disabled&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny'],
			postInteractionWait: 3000,
			rightClickSelector: '.react-contextmenu-wrapper',
			postInteractionWait: 3000,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/contextmenu_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/contextmenu_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/contextmenu_test/html_report',
		ci_report: 'backstop_data/dark_theme/contextmenu_test/ci_report',
	},
	report: ['browser'],
	engine: 'puppeteer',
	engineOptions: {
		args: ['--no-sandbox'],
	},
	asyncCaptureLimit: 1,
	asyncCompareLimit: 50,
	debug: false,
	debugWindow: false,
};
