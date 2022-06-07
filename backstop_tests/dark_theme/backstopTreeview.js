module.exports = {
	id: 'Treeview dark visual tests_',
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
			label: 'opens twice basic menu',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-treeview--basic-treeview&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]', '#root li:nth-child(2)', '#root li:nth-child(4)'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'click disable button and opens directory menu',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-treeview--directory-tree-view&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'#root li:nth-child(2) button:first-child',
				'#root li:nth-child(3)',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'multiselect with disable button',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-treeview--multiselect&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'#root li:nth-child(2) i:first-child',
				'#root li:nth-child(3) button:last-child',
				'#root li:nth-child(2) i:last-child',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'multiselect with edit button',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-treeview--multiselect-2&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'#root li:nth-child(3) i:first-child',
				'#root li:nth-child(3) i:last-child',
				'#root li:nth-child(4) i:first-child',
				'#root li:nth-child(4) button:first-child',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'multiselect with coloured numbers',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-treeview--multiselect-3&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'#root li:first-child i:first-child',
				'#root li:nth-child(5) i:first-child',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/treeview_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/treeview_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/treeview_test/html_report',
		ci_report: 'backstop_data/dark_theme/treeview_test/ci_report',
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
