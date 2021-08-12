module.exports = {
	id: 'EPO Design System - Header component visual tests',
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
			label: 'Header with utility component',
			url: 'http://localhost:54493/iframe.html?id=navigation-header--utility-component&args=&viewMode=story',
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'Header with logo, drawer and brand name',
			url:
				'http://localhost:54493/iframe.html?id=navigation-header--logo-drawer-brand-name-header&args=&viewMode=story',
			selectors: ['#root header'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'Header with brand name and drawer menu',
			url:
				'http://localhost:54493/iframe.html?id=navigation-header--brand-name-and-drawer-menu-in-header&viewMode=story',
			selectors: ['#root header'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
		{
			label: 'Header with only drawer menu',
			url:
				'http://localhost:54493/iframe.html?id=navigation-header--only-drawer-menu-in-header&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['button[aria-label="Global menu"]', 'button[aria-label="collapse"]'],
			selectorExpansion: true,
			misMatchThreshold: 0,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/header_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/header_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/header_test/html_report',
		ci_report: 'backstop_data/header_test/ci_report',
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
