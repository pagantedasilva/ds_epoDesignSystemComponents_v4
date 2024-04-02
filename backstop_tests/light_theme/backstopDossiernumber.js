// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
	id: 'DossierNumber light visual tests_',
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
			label: 'default with open list',
			url: baseUrl + 'iframe.html?args=&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with leftTop list placement',
			url:
				baseUrl + 'iframe.html?args=listPlacement:leftTop&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with left list placement',
			url: baseUrl + 'iframe.html?args=listPlacement:left&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with leftBottom list placement',
			url:
				baseUrl +
				'iframe.html?args=listPlacement:leftBottom&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with bottom list placement',
			url: baseUrl + 'iframe.html?args=listPlacement:bottom&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with bottomRight list placement',
			url:
				baseUrl +
				'iframe.html?args=listPlacement:bottomRight&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with rightBottom list placement',
			url:
				baseUrl +
				'iframe.html?args=listPlacement:rightBottom&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with right list placement',
			url: baseUrl + 'iframe.html?args=listPlacement:right&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with rightTop list placement',
			url:
				baseUrl +
				'iframe.html?args=listPlacement:rightTop&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with topRight list placement',
			url:
				baseUrl +
				'iframe.html?args=listPlacement:topRight&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with top list placement',
			url: baseUrl + 'iframe.html?args=listPlacement:top&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with topLeft list placement',
			url:
				baseUrl + 'iframe.html?args=listPlacement:topLeft&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with auto list placement',
			url: baseUrl + 'iframe.html?args=listPlacement:auto&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with mini size',
			url: baseUrl + 'iframe.html?args=size:mini&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with compact size',
			url: baseUrl + 'iframe.html?args=size:compact&id=epo-dossiernumber--playground-lite&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'when typing dossier number',
			url: baseUrl + 'iframe.html?iargs=&id=epo-dossiernumber--playground-lite&viewMode=story',
			keyPressSelectors: [
				{
					selector: 'input',
					keyPress: '15',
				},
			],
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		/*{
			label: 'after clicking dossier from list',
			url: baseUrl + 'iframe.html?id=epo-dossierinput--playground-lite&viewMode=story',
			clickSelectors: [ 'div[data-testid="epo-dossier-number"] span div:nth-child(2) div div ul li:nth-child(2)' ],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},*/
		{
			label: 'with context menu',
			url:
				baseUrl +
				'iframe.html?args=&id=epo-dossiernumber-variants--dossier-number-with-context-menu&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with click on context menu',
			url:
				baseUrl +
				'iframe.html?args=&id=epo-dossiernumber-variants--dossier-number-with-context-menu&viewMode=story',
			clickSelectors: ['svg[data-testid="MoreVertIcon"]'],
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with error state',
			url: baseUrl + 'iframe.html?id=epo-dossiernumber-variants--dossier-number-error-state&args=&viewMode=story',
			selectors: ['viewport'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/light_theme/dossiernumber_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/light_theme/dossiernumber_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/light_theme/dossiernumber_test/html_report',
		ci_report: 'backstop_data/light_theme/dossiernumber_test/ci_report',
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
