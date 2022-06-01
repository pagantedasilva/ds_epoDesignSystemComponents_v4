module.exports = {
	id: 'DataTable dark visual tests_',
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
			label: 'after selecting filters',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&args=&viewMode=story',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			keyPressSelectors: [
				{
					selector: "input[placeholder='Year contains']",
					keyPress: '1',
				},
				{
					selector: "input[placeholder='Brand contains']",
					keyPress: 'a',
				},
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with template',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--template&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with responsive columns width with boundaries',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--responsive-columns-width-with-boundaries&args=&viewMode=story',
			selectors: ['#root'],
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableInfoHoverTableLine.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableScrollHoverTableLine.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - hover table line scrolling to right',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableScrollHoverTableLineScrollingToRight.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - hover table line',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterHoverTableLine.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidYear.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidBrand.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidColor.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid year',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidYear.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid brand',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidBrand.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid color',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidColor.js',
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsHover.js',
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
		{
			label: 'with DataTable Expands - default',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['[data-testid=WbSunnyIcon]'],
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - hover',
			url:
				'https://batavia.internal.epo.org/designsystemmaster/sites/storybook-v3/iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableExpandsHover.js',
			postInteractionWait: 3000,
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
			postInteractionWait: 3000,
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
			postInteractionWait: 3000,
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
			postInteractionWait: 3000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableGroupsHover.js',
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionBasicHover.js',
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionCheckboxHover.js',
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
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionRadioHover.js',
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
	],
	paths: {
		bitmaps_reference: 'backstop_data/dark_theme/datatable_test/bitmaps_reference',
		bitmaps_test: 'backstop_data/dark_theme/datatable_test/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/dark_theme/datatable_test/html_report',
		ci_report: 'backstop_data/dark_theme/datatable_test/ci_report',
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
