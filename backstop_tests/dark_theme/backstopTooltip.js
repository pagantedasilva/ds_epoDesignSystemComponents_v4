module.exports = {
	id: 'Tooltip dark visual tests_',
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
			label: 'displays text on left',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--left&args=&viewMode=story',
			selectors: ['#root'],
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverText.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text on right',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--right&args=&viewMode=story',
			selectors: ['#root'],
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverText.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text on top',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--top&args=&viewMode=story',
			delay: 5000,
				onReadyScript: 'puppet/custom/dark_theme/tooltipHoverText.js',
			postInteractionWait: 6000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text on bottom',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--bottom&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverText.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text with button',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--tooltip-button&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverButton.js',
			postInteractionWait: 10000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text with button disabled',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--tooltip-disabled-button&args=&viewMode=story',
			delay: 5000,
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverAnchor.js',
			postInteractionWait: 8000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text with link',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--tooltip-link&args=&viewMode=story',
			delay: 5000,
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverText.js',
			postInteractionWait: 6000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'displays text with anchor',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=overlays-tooltip--tooltip-with-anchor&args=&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/tooltipHoverAnchor.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/tooltip_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/tooltip_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/tooltip_test/html_report',
		ci_report: 'backstop_data/dark_theme/tooltip_test/ci_report',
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
