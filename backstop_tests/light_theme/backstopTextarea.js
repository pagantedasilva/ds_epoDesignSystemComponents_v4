// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
	id: 'Textarea light visual tests_',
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
			label: 'writing without error',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=&viewMode=story',
			selectors: ['#root'],
			keyPressSelectors: [{ selector: '#root textarea', keyPress: 'test input in textarea field' }],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'writing with error',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=&viewMode=story',
			selectors: ['#root'],
			keyPressSelectors: [
				{
					selector: '#root textarea',
					keyPress: 'test input in textarea field with more than 50 characters',
				},
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with disabled mode',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=disabled:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with error mode',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=error:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with positive mode',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=positive:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with readonly mode',
			url: baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=readOnly:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			// QA add resize behaviour
			label: 'with resizeable box',
			url:
				baseUrl +
				'iframe.html?id=forms-textarea-behaviours-resizable--resizable&args=readOnly:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with mini size and clearable',
			url:
				baseUrl + 'iframe.html?id=forms-textarea--playground-lite&args=size:mini;clearable:true&viewMode=story',
			selectors: ['#root'],
			keyPressSelectors: [{ selector: '#root textarea', keyPress: 'test input in textarea field' }],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/light_theme/textarea_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/light_theme/textarea_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/light_theme/textarea_test/html_report',
		ci_report: 'backstop_data/light_theme/textarea_test/ci_report',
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
