module.exports = {
	id: 'Dossierinput dark visual tests_',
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
			label: 'with results found',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'span > i'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'in disabled mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--disabled&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelectors: ['#root input'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'in positive mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--positive&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectors: ['#root'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'in error mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--error&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectors: ['#root'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'in readonly mode',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--read-only&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelectors: ["input[aria-label='Search dossier']"],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'without results found',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--no-results&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'i.icon-keyboard_arrow_down'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'div[data-epo="epo-dossier-input"] > div span i'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'div[data-epo="epo-dossier-input"] > div span i',
				'ul[role="listbox"] li:last-child',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - selected and open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/formDossierInputSelectedAndOpen.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/dossierinput_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/dossierinput_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/dossierinput_test/html_report',
		ci_report: 'backstop_data/dark_theme/dossierinput_test/ci_report',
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
