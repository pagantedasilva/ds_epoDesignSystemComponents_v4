module.exports = {
	id: 'Applicationnumber light visual tests__',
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
			label: 'opens phase dropdown',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--basic&args=&viewMode=story',
			clickSelectors: ['[value="search"]'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'opens application number dropdown',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--application-number-without-phase&args=&viewMode=story',
			clickSelectors: ['[value="pct"]'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'without phase and hover procedural language',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--application-number-without-phase&args=&viewMode=story',
			hoverSelectors: ['#bui6__anchor'],
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays dossier number and hover search phase',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--display-dossier-number&args=&viewMode=story',
			hoverSelectors: ['#bui9__anchor'],
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays and hover application number',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--display-dossier-number&args=&viewMode=story',
			hoverSelectors: ['#bui10__anchor'],
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays and hover dossier number',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--display-dossier-number&args=&viewMode=story',
			hoverSelectors: ['#bui12__anchor'],
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays menu icon and list',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-applicationnumber--application-number-with-menu&args=&viewMode=story',
			clickSelectors: ["[title='Open menu']"],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/light_theme/applicationnumber_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/light_theme/applicationnumber_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/light_theme/applicationnumber_test/html_report',
		ci_report: 'backstop_data/light_theme/applicationnumber_test/ci_report',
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
