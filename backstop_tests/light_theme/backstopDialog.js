// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
	id: 'Dialog light visual tests_',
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
	onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',
	scenarios: [
		{
			label: 'opens in default mode',
			url: baseUrl + 'iframe.html?id=overlays-dialog--playground-lite&args=&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with info theme',
			url: baseUrl + 'iframe.html?&id=overlays-dialog--playground-lite&args=kind:info&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with positive theme',
			url: baseUrl + 'iframe.html?&id=overlays-dialog--playground-lite&args=kind:positive&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with warning theme and full layout',
			url:
				baseUrl +
				'iframe.html?&id=overlays-dialog--playground-lite&args=layout:full;kind:warning&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with negative theme and auto layout',
			url:
				baseUrl +
				'iframe.html?&id=overlays-dialog--playground-lite&args=layout:auto;kind:negative&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with footer',
			url: baseUrl + 'iframe.html?id=overlays-dialog-dialogfooter--example&args=&viewMode=story',
			clickSelectors: ['#root > div > div > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with mini size',
			url: baseUrl + 'iframe.html?id=overlays-dialog-themeandlayout-sizes--sizes&args=&viewMode=story',
			clickSelectors: ['#root > div > div > div:first-child > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with compact size',
			url: baseUrl + 'iframe.html?id=overlays-dialog-themeandlayout-sizes--sizes&args=&viewMode=story',
			clickSelectors: ['#root > div > div > div:nth-child(2) > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with default size',
			url: baseUrl + 'iframe.html?id=overlays-dialog-themeandlayout-sizes--sizes&args=&viewMode=story',
			clickSelectors: ['#root > div > div > div:nth-child(3) > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens with large size',
			url: baseUrl + 'iframe.html?id=overlays-dialog-themeandlayout-sizes--sizes&args=&viewMode=story',
			clickSelectors: ['#root > div > div > div:nth-child(4) > button'],
			postInteractionWait: 1000,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/light_theme/dialog_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/light_theme/dialog_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/light_theme/dialog_test/html_report',
		ci_report: 'backstop_data/light_theme/dialog_test/ci_report',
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
