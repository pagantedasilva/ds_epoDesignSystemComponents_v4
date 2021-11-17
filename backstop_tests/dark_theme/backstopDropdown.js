module.exports = {
	id: 'Dropdown dark visual tests',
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
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--info&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with preset combo mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--preset-combo&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with multi-select mode after adding option',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--preset-multi&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down', "li[id='bui-4'] span:nth-child(3)"],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with multi-select-search mode after applying tags',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--multi-search&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny'],
			keyPressSelectors: [{ selector: '#root input', keyPress: 'aqua' }],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with items after depending on label',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--item-after-depending-on-label-info&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with different variants',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--variants&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with different sizes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--sizes&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'in web component',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--dropdown-in-web-component&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '.icon-keyboard_arrow_down'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'check if icons exist',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-dropdown--multi-search&args=&viewMode=story',
			selectors: ['#root i'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/dropdown_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/dropdown_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/dropdown_test/html_report',
		ci_report: 'backstop_data/dark_theme/dropdown_test/ci_report',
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
