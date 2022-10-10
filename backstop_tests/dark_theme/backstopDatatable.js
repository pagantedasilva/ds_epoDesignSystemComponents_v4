// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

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
	onReadyScript: 'puppet/onReadyWithDarkFrameSetup.js',
	scenarios: [
		{
			label: 'after selecting filters',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&args=&viewMode=story',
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
				baseUrl +
				'iframe.html?id=information-datatable--template&args=&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with responsive columns width with boundaries',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--responsive-columns-width-with-boundaries&args=&viewMode=story',
			selectors: ['#root'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Info - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Info - hover table line',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--info&viewMode=story',
			readySelector: 'table[role="grid"]',
			onReadyScript: 'puppet/custom/dark_theme/dataTableInfoHoverTableLine.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - scroll bottom right',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			scrollToSelector: 'tr:nth-child(40) > td:nth-child(3)',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - hover table line',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableScrollHoverTableLine.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Scroll - hover table line scrolling to right',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--scroll&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableScrollHoverTableLineScrollingToRight.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - hover table line',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterHoverTableLine.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid year',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidYear.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid brand',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidBrand.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for valid color',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForValidColor.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid year',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidYear.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid brand',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidBrand.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Filter - search for invalid color',
			url:
				baseUrl +
				'iframe.html?id=information-datatable--filter&viewMode=story',
			onReadyScript: 'puppet/custom/dark_theme/dataTableFilterSearchForInvalidColor.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - resized table',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsResizedTable.js',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Sticky Columns - resized table and hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-columnsticky--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableStickyColumnsResizedTableWithHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableExpandsHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - open',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tr:nth-child(3) button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - close',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tr:nth-child(3) button', 'tr:nth-child(3) button[aria-expanded="true"]'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Expands - open two',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-expands--expand&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tr:nth-child(3) button', 'tr:nth-child(1) button'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Groups - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-groups--row-groups&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Groups - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-groups--row-groups&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableGroupsHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Basic - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Basic - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionBasicHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Basic - select',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tbody > tr:nth-child(2)'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		,
		{
			label: 'with DataTable Selection Basic - select two',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionbasic--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tbody > tr:nth-child(2)', 'tbody > tr:nth-child(4)'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionCheckboxHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - select one',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tbody > tr:nth-child(2) div[role="checkbox"]'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Checkbox - select three',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'tbody > tr:nth-child(1) div[role="checkbox"]',
				'tbody > tr:nth-child(2) div[role="checkbox"]',
				'tbody > tr:nth-child(4) div[role="checkbox"]',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		,
		{
			label: 'with DataTable Selection Checkbox - select & unselect',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectioncheckbox--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tbody > tr:nth-child(2) div[role="checkbox"]', 'tbody > tr:nth-child(2) div.p-highlight'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - hover',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			onReadyScript: 'puppet/custom/dark_theme/dataTableSelectionRadioHover.js',
			postInteractionWait: 2000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - one selected',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: ['tbody > tr:nth-child(2) td.p-selection-column'],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - two selected',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'tbody > tr:nth-child(2) td.p-selection-column',
				'tbody > tr:nth-child(4) td.p-selection-column',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Selection Radio - select and unselect',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-selectionradio--example&viewMode=story',
			readySelector: 'div.p-datatable',
			clickSelectors: [
				'tbody > tr:nth-child(4) td.p-selection-column',
				'tbody > tr.p-highlight:nth-child(4) td.p-selection-column',
			],
			postInteractionWait: 1000,
			selectorExpansion: true,
			misMatchThreshold: 0.1,
			requireSameDimensions: true,
		},
		{
			label: 'with DataTable Variants - default',
			url:
				baseUrl +
				'iframe.html?id=information-datatable-variants--examples&viewMode=story',
			readySelector: 'div.p-datatable',
			postInteractionWait: 1000,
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
