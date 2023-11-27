// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
	id: 'Dropdownbutton dark visual tests_',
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
		{
			label: 'with disabled variant',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton--playground-lite&args=disabled:true&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with toggle variant',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-beharviours-toggle--toggle&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with custom content',
			url:
				baseUrl +
				'iframe.html?id=basics-dropdownbutton-patterns-custom-content--custom-content&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with custom list options',
			url:
				baseUrl +
				'iframe.html?id=basics-dropdownbutton-patterns-custom-list-options--custom-list-options&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with filter',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-patterns-filter--filter&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with filter after valid search',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-patterns-filter--filter&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dropdownButtonFilterSearchValid.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with filter after invalid search',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-patterns-filter--filter&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dropdownButtonFilterSearchInvalid.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with primary theme',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-theme-and-layout-basic--basic&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with secondary theme and icons',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-theme-and-layout-icons--icons&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with tertiary theme and checkboxes',
			url:
				baseUrl +
				'iframe.html?id=basics-dropdownbutton-theme-and-layout-checkboxes--checkboxes&args=&viewMode=story',
			clickSelectors: [
				'.icon-keyboard_arrow_down',
				'body div:nth-child(5) div:nth-child(1) div span div:nth-child(2) div div:nth-child(2) ul li:nth-child(2) div div label span i',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with nested lists',
			url: baseUrl + 'iframe.html?id=basics-dropdownbutton-theme-and-layout-nested--nested&args=&viewMode=story',
			clickSelectors: ['.icon-keyboard_arrow_down'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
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
