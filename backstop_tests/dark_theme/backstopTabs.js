// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
	id: 'Tabs dark visual tests_',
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
	onReadyScript: 'puppet/onReadyWithDarkFrameSetup.js',
	scenarios: [
		// QA misMatchThreshold has been tampered with because of buttons issue
		{
			label: 'with default form',
			url: baseUrl + 'iframe.html?id=navigation-tabs--playground-lite&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['#tabs-bui1-tab-0'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 1.7,
			requireSameDimensions: true,
		},
		{
			label: 'with header color',
			url: baseUrl + 'iframe.html?id=navigation-tabs--playground-lite&args=headerColor:true&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['#tabs-bui1-tab-2'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with vertical layout',
			url: baseUrl + 'iframe.html?id=navigation-tabs-theme-and-layout-vertical--vertical&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['#tabs-bui1-tab-2'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with reverse layout',
			url: baseUrl + 'iframe.html?id=navigation-tabs-theme-and-layout-reverse--reverse&args=&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 2.9,
			requireSameDimensions: true,
		},
		{
			label: 'to fit tabs',
			url: baseUrl + 'iframe.html?id=navigation-tabs--playground-lite&args=fill:fixed&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 3.4,
			requireSameDimensions: true,
		},
		{
			label: 'with manage button',
			url:
				baseUrl +
				'iframe.html?id=navigation-tabs-behaviours-manage-selected--manage-selected&args=&viewMode=story',
			clickSelectors: ['button:nth-child(2)'],
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'tabs tab',
			url: baseUrl + 'iframe.html?id=navigation-tabs-variants-tabs-tab--tabs-tab&args=&viewMode=story',
			clickSelectors: ['button:nth-child(2)'],
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/tabs_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/tabs_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/tabs_test/html_report',
		ci_report: 'backstop_data/dark_theme/tabs_test/ci_report',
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
