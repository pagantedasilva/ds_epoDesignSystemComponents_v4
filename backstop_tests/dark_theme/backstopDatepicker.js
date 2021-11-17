module.exports = {
	id: 'Datepicker dark visual tests',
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
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--info&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with disabled mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--disabled&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with error mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--error&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'with positive mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--positive&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['.icon-wb_sunny'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after clearing date',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--clearable&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', 'i[title="Clear value"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after opening min/max dates',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--min-max-dates&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', 'input[placeholder="dd.mm.yyyy"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after opening exclude dates',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--with-exclude-dates&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', 'input[placeholder="dd.mm.yyyy"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'after selecting range',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--range&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', 'input[placeholder="dd.mm.yyyy - dd.mm.yyyy"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'check if icons exist',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-testing/iframe.html?id=form-datepicker--info&args=&viewMode=story',
			clickSelectors: ['.icon-wb_sunny', '#dtp-001'],
			selectors: ['#root div:nth-child(2) div:nth-child(2) input', '.icon-keyboard_arrow_down'],
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/datepicker_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/datepicker_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/datepicker_test/html_report',
		ci_report: 'backstop_data/dark_theme/datepicker_test/ci_report',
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
