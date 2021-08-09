module.exports = {
	id: 'EPO Design System - ProgressBar component visual tests',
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
			label: 'progressbar with basic mode and no loading',
			url: 'http://localhost:62581/iframe.html?id=information-progressbar--info&viewMode=story',
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'progressbar with label and 20% loading',
			url: 'http://localhost:62581/iframe.html?id=information-progressbar--with-label&args=&viewMode=story',
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'progressbar with custom layout label',
			url:
				'http://localhost:62581/iframe.html?id=information-progressbar--custom-layout-label&args=&viewMode=story',
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'progressbar with indicator',
			url: 'http://localhost:62581/iframe.html?id=information-progressbar--with-indicator&args=&viewMode=story',
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/progressbar_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/progressbar_test/bitmaps_test',
		engine_scripts: 'backstop_data/progressbar_test/engine_scripts',
		html_report: 'backstop_data/progressbar_test/html_report',
		ci_report: 'backstop_data/progressbar_test/ci_report',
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
