module.exports = {
	id: 'Contextmenu light visual tests_',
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
		,/*
		// -----------------------------
		// Context Menu - Base Container
		// -----------------------------
		{
			label: 'with base container - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with base container - right click',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/contextMenuBaseContainerRightClick.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with base container - click to close context menu',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/contextMenuBaseContainerRightClick.js',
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
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - right click',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/contextMenuListComponentRightClick.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - right click and hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/contextMenuListComponentRightClickAndHover.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with list component - selected item',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-listcomponent--example&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/contextMenuListComponentSelectedItem.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		// -----------------------------
		// Information Datatable
		// -----------------------------

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story

		{
			label: 'with DataTable Info - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Info - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			hoverSelector: 'table > tbody > tr:nth-child(1)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story

		{
			label: 'with DataTable Scroll - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - scroll bottom right',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			scrollToSelector: 'tr:nth-child(40) > td:nth-child(3)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			hoverSelector: 'tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - hover table line scrolling to right',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			scrollToSelector: 'tr:nth-child(2) > td:nth-child(3)',
			hoverSelector: 'tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story

		{
			label: 'with DataTable Filter - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			hoverSelector: 'table > tbody > tr:nth-child(3)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForValidYear.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForValidBrand.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForValidColor.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForInvalidYear.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForInvalidBrand.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/dataTableFilterSearchForInvalidColor.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},*/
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
	/*
		{
			label: 'Form Dossier Input - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			clickSelectors: ['div[data-epo="epo-dossier-input"] > div span i'],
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
			clickSelectors: ['div[data-epo="epo-dossier-input"] > div span i', 'ul[role="listbox"] li:last-child'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Form Dossier Input - selected and open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/formDossierInputSelectedAndOpen.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		*/
	// -----------------------------
	// Information Spinner
	// -----------------------------
	//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--themes
	/*
		{
			label: 'with Information Spinner - themes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--themes&viewMode=story',
			readySelector: '#theme-switcher-control > div > div:nth-child(3)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
	//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--sizes
		{
			label: 'with Information Spinner - sizes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--sizes&viewMode=story',
			readySelector: '#theme-switcher-control > div > div:nth-child(3)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		*/
	// -----------------------------
	// Split Button
	// -----------------------------
	//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite
	//manu: to check how to get more variants from URL
	/*
		{
			label: 'Split Button Playground Lite - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [' div[aria-label="button-group"] > button'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - dropdown open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['  div[aria-label="button-group"] > div'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			onReadyScript: 'puppet/custom/light_theme/splitButtonDropdownOptionHovered.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - dropdown option selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: [
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		*/
	],
	paths: {
		bitmaps_reference: 'backstop_data/light_theme/contextmenu_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/light_theme/contextmenu_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/light_theme/contextmenu_test/html_report',
		ci_report: 'backstop_data/light_theme/contextmenu_test/ci_report',
	},
	report: ['browser'],
	engine: 'puppeteer',
	engineOptions: {
		args: ['--no-sandbox'],
	},
	asyncCaptureLimit: 5,
	asyncCompareLimit: 50,
	debug: true,
	debugWindow: true,
};
