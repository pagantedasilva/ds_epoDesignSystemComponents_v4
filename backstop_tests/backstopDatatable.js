module.exports = {
	id: 'EPO Design System - DataTable component visual tests',
	viewports: [
		{
			label: 'phone_v',
			width: 320,
			height: 480,
		},
		{
			label: 'iPhone_v',
			width: 375,
			height: 667,
			deviceScaleFactor: 2.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
		},
		{
			label: 'tablet_h',
			width: 1024,
			height: 768,
		},
		{
			label: 'iPad_h',
			width: 1024,
			height: 768,
			deviceScaleFactor: 1.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
		},
		{
			label: 'desktop full HD',
			width: 1920,
			height: 1080,
		},
	],
	onBeforeScript: 'puppet/onBefore.js',
	onReadyScript: 'puppet/onReady.js',
	scenarios: [
		{
			label: 'datatable with base mode',
			url: 'http://localhost:54493/iframe.html?id=information-datatable--base&args=&viewMode=story',
			selectors: ['.epo-data-table'],

			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'datatable with filter',
			url: 'http://localhost:54493/iframe.html?id=information-datatable--data-table-filter&args=&viewMode=story',
			selectors: ['.epo-data-table'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'datatable after selecting filters',
			url: 'http://localhost:54493/iframe.html?id=information-datatable--data-table-filter&args=&viewMode=story',
			selectors: ['.epo-data-table'],
			keyPressSelectors: [
				{
					selector: 'input[placeholder="Vin starts with"]',
					keyPress: 'greg',
				},
				{
					selector: 'input[placeholder="Year contains"]',
					keyPress: '20',
				},
			],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'datatable with reponsive columns width and boundaries',
			url:
				'http://localhost:54493/iframe.html?id=information-datatable--data-table-reponsive-columns-width-with-boundaries&args=&viewMode=story',
			selectors: ['.epo-data-table'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/datatable_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/datatable_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/datatable_test/html_report',
		ci_report: 'backstop_data/datatable_test/ci_report',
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
