module.exports = {
	id: 'Dropdownbutton dark visual tests',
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
			label: 'with primary theme',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--primary-basic&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with secondary theme and icons',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--secondary-theme-with-icons&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with tertiary theme and checkboxes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--tertiary-theme-with-checkboxes&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down', '#bui-3'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with toggle variant',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--toggle-variant&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with disabled variant',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--disabled-variant&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with nested lists',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--nested-lists&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'check if icons exist',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=basics-dropdownbutton--primary-basic&args=&viewMode=story',
			selectors: ['.icon-keyboard_arrow_down'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/dropdownbutton_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/dropdownbutton_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/dropdownbutton_test/html_report',
		ci_report: 'backstop_data/dark_theme/dropdownbutton_test/ci_report',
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
