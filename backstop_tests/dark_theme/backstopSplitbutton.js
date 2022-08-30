module.exports = {
	id: 'Splitbutton dark visual tests_',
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
			label: 'Split Button - Basic - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - send selected and click outside',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button', '#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - send selected and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > button[data-active="false"]',
				'div[aria-label="button-group"] > button[data-active="false"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > div'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - Send dropdown option selected directly',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - Send dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - Preview dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Basic - Save dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - send selected and click outside',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button', '#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - send selected and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > button[data-active="false"]',
				'div[aria-label="button-group"] > button[data-active="false"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > div'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - Send dropdown option selected directly',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - Send dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - Preview dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Size Mini - Save dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--size-mini&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 4000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - send selected and click outside',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button', '#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - send selected and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > button[data-active="false"]',
				'div[aria-label="button-group"] > button[data-active="false"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > div'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - Send dropdown option selected directly',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - Send dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - Preview dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Label From Options - Save dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--label-from-options&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - send selected and click outside',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button', '#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - send selected and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > button[data-active="false"]',
				'div[aria-label="button-group"] > button[data-active="true"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > div'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - Send dropdown option selected directly',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - Send dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - Preview dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Toogle Action Button - Save dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--toogle-action-button&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - send selected and click outside',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > button', '#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - send selected and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > button[data-active="false"]',
				'div[aria-label="button-group"] > button[data-active="false"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['div[aria-label="button-group"] > div'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - Send dropdown option selected directly',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - Send dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(1)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - Preview dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(2)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button - Theme Tertiary - Save dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=basics-split-button--theme-tertiary&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/splitbutton_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/splitbutton_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/splitbutton_test/html_report',
		ci_report: 'backstop_data/dark_theme/splitbutton_test/ci_report',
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
