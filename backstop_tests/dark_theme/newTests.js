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
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with base container - right click',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-overlays-contextmenu-basecontainer--example&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/contextMenuBaseContainerRightClick.js',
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
			postInteractionWait: 1000,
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

		{
			label: 'with DataTable Info - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Info - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - scroll bottom right',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'table > tbody > tr:nth-child(3)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidYear.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidBrand.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidColor.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidYear.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidBrand.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidColor.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story
		{
			label: 'with DataTable Sticky Columns - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector:
				'div.p-datatable-scrollable-view.p-datatable-frozen-view > div.p-datatable-scrollable-body > table > tbody > tr:nth-child(1)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - resized table',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsResizedTable.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - resized table and hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsResizedTableWithHover.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story
		{
			label: 'with DataTable Expands - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'tbody > tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - open',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tr:nth-child(3) button'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - close',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tr:nth-child(3) button',
				'tr:nth-child(3) button[aria-expanded="true"]',
			],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - open two',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tr:nth-child(3) button', 'tr:nth-child(1) button'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-groups--row-groups&viewMode=story
		{
			label: 'with DataTable Groups - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-groups--row-groups&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Groups - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-groups--row-groups&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'tbody > tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		//Click on Row: https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story
		{
			label: 'with DataTable Selection Basic - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Basic - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'tbody > tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Basic - select',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody > tr:nth-child(2)'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		,
		{
			label: 'with DataTable Selection Basic - select two',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody > tr:nth-child(2)', 'tbody > tr:nth-child(4)'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story
		{
			label: 'with DataTable Selection Checkbox - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'tbody > tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - select one',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody > tr:nth-child(2) div[role="checkbox"]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - select three',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tbody > tr:nth-child(1) div[role="checkbox"]',
				'tbody > tr:nth-child(2) div[role="checkbox"]',
				'tbody > tr:nth-child(4) div[role="checkbox"]',
			],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		,
		{
			label: 'with DataTable Selection Checkbox - select & unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tbody > tr:nth-child(2) div[role="checkbox"]',
				'tbody > tr:nth-child(2) div.p-highlight',
			],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		//Need to be improved (we can wait to include this) https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story
		{
			label: 'with DataTable Selection Radio - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			hoverSelector: 'tbody > tr:nth-child(2)',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - one selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'tbody > tr:nth-child(2) td.p-selection-column'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - two selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tbody > tr:nth-child(2) td.p-selection-column',
				'tbody > tr:nth-child(4) td.p-selection-column',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - select and unselect',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'[data-testid=WbSunnyIcon]',
				'tbody > tr:nth-child(4) td.p-selection-column',
				'tbody > tr.p-highlight:nth-child(4) td.p-selection-column',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-variants--examples&viewMode=story
		{
			label: 'with DataTable Variants - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-variants--examples&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		// -----------------------------
		// Form Dossier Input
		// -----------------------------
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info
		//empty, open, selected

		{
			label: 'Form Dossier Input - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=form-dossierinput--info&viewMode=story',
			readySelector: 'div[data-epo="epo-dossier-input"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		// -----------------------------
		// Information Spinner
		// -----------------------------
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--themes

		{
			label: 'with Information Spinner - themes',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-spinner--themes&viewMode=story',
			readySelector: '#theme-switcher-control > div > div:nth-child(3)',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},

		// -----------------------------
		// Split Button
		// -----------------------------
		//https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite
		//manu: to check how to get more variants from URL

		{
			label: 'Split Button Playground Lite - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - send selected',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			readySelector: 'div[aria-label="button-group"]',
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'div[aria-label="button-group"] > button'],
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
			clickSelectors: ['[data-testid=WbSunnyIcon]', 'div[aria-label="button-group"] > div'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'Split Button Playground Lite - dropdown option hovered',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=drupal-basics-split-button--playground-lite&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/splitButtonDropdownOptionHovered.js',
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
				'[data-testid=WbSunnyIcon]',
				'div[aria-label="button-group"] > div',
				'div[aria-label="button-group"] > div span ul li:nth-child(3)',
			],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
