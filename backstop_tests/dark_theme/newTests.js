module.exports = {
	id: 'Contextmenu dark visual tests_',
	viewports: [
		{
			label: 'XL2',
			width: 1920,
			height: 1080,
		},
	],
	onBeforeScript: 'puppet/onBefore.js',
	onReadyScript: 'puppet/onReady.js',
	scenarios: [
		// -----------------------------
		// Context Menu - Base Container
		// -----------------------------
		{
			label: 'with base container - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with base container - right click',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuBaseContainerRightClick.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with base container - click to close context menu',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuBaseContainerRightClick.js',
			clickSelectors: ['h4'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		// -----------------------------
		// Context Menu - List Component
		// -----------------------------
		{
			label: 'with list component - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - right click',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuListComponentRightClick.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - right click and hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuListComponentRightClickAndHover.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - selected item',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuListComponentSelectedItem.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		// -----------------------------
		// Information Datatable
		// -----------------------------

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-groups--row-groups&viewMode=story
		//Click on Row: https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story
		//Need to be improved (we can wait to include this) https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-variants--examples&viewMode=story

		// -----------------------------
		// Form Dossier Input
		// -----------------------------

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info
		//empty, open, selected

		// -----------------------------
		// Information Spinner
		// -----------------------------

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--themes
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--sizes

		// -----------------------------
		// Split Button
		// -----------------------------

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite
		//manu: to check how to get more variants from URL
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/contextmenu_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/contextmenu_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/contextmenu_test/html_report',
		ci_report: 'backstop_data/dark_theme/contextmenu_test/ci_report',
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
