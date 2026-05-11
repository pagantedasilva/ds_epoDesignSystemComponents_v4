// // get Base URL from allTestsFilename.js
// const baseUrl = require('../constants.js').BASE_URL;

// module.exports = {
//   id: 'Prioritycontainer light visual tests_',
//   viewports: [
//     {
//       label: 'XS',
//       width: 320,
//       height: 480,
//     },
//     {
//       label: 'SM',
//       width: 576,
//       height: 667,
//       deviceScaleFactor: 2.0,
//       pageScaleFactor: 1.0,
//       mobile: true,
//       userAgent:
//         'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
//     },
//     {
//       label: 'MD',
//       width: 768,
//       height: 1024,
//     },
//     {
//       label: 'LG',
//       width: 960,
//       height: 1280,
//       deviceScaleFactor: 1.0,
//       pageScaleFactor: 1.0,
//       mobile: true,
//       userAgent:
//         'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
//     },
//     {
//       label: 'XL2',
//       width: 1920,
//       height: 1080,
//     },
//   ],
//   onBeforeScript: 'puppet/onBefore.js',
//   onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',
//   scenarios: [
//     {
//       label: 'with general components',
//       url: baseUrl + 'iframe.html?id=navigation-prioritycontainer--playground',
//       postInteractionWait: 1000,
//       selectorExpansion: true,
//       misMatchThreshold: 0.1,
//       requireSameDimensions: true,
//     },
//     {
//       label: 'with horizontal button groups',
//       url:
//         baseUrl +
//         'iframe.html?id=navigation-prioritycontainer-theme-button-groups-horizontal--button-groups-horizontal',
//       postInteractionWait: 1000,
//       selectorExpansion: true,
//       misMatchThreshold: 0.1,
//       requireSameDimensions: true,
//     },
//     /* {
// 			label: 'with vertical button groups',
// 			url: baseUrl + 'iframe.html?id=navigation-prioritycontainer--responsive-button-groups-vertical-components',
// 			postInteractionWait: 1000,
// 			selectorExpansion: true,
// 			misMatchThreshold: 0.1,
// 			requireSameDimensions: true,
// 		},
// 		{
// 			label: 'with radio group',
// 			url: baseUrl + 'iframe.html?id=navigation-prioritycontainer--responsive-radio-groups-components',
// 			postInteractionWait: 1000,
// 			selectorExpansion: true,
// 			misMatchThreshold: 0.1,
// 			requireSameDimensions: true,
// 		}, */
//     // {
//     // 	label: 'with general components and dropdown component',
//     // 	url: baseUrl + 'iframe.html?id=navigation-prioritycontainer--responsive-general-components-with-dropdown-button',
//     // 	postInteractionWait: 1000,
//     // 	selectorExpansion: true,
//     // 	misMatchThreshold: 0.1,
//     // 	requireSameDimensions: true,
//     // },
//     {
//       label: 'with resized div after clicking more button',
//       url: baseUrl + 'iframe.html?id=navigation-prioritycontainer--playground',
//       onReadyScript: 'puppet/custom/light_theme/priorityContainerResizeDivAndClick.js',
//       selectors: ['viewport'],
//       postInteractionWait: 1000,
//       selectorExpansion: true,
//       misMatchThreshold: 0.1,
//       requireSameDimensions: true,
//     },
//     {
//       label: 'with customized item properties',
//       url:
//         baseUrl +
//         'iframe.html?id=navigation-prioritycontainer-theme-customise-item-properties-when-collapsed--customise-item-properties-when-collapsed',
//       selectors: ['viewport'],
//       postInteractionWait: 1000,
//       selectorExpansion: true,
//       misMatchThreshold: 0.1,
//       requireSameDimensions: true,
//     },
//     {
//       label: 'with customized item properties after click more',
//       url:
//         baseUrl +
//         'iframe.html?id=navigation-prioritycontainer-theme-customise-item-properties-when-collapsed--customise-item-properties-when-collapsed',
//       onReadyScript: 'puppet/custom/light_theme/priorityContainerResizeDivAndClick.js',
//       selectors: ['viewport'],
//       postInteractionWait: 1000,
//       selectorExpansion: true,
//       misMatchThreshold: 0.1,
//       requireSameDimensions: true,
//     },
//   ],
//   paths: {
//     bitmaps_reference: 'backstop_data/light_theme/prioritycontainer_test/bitmaps_reference',
//     bitmaps_test: 'backstop_data/light_theme/prioritycontainer_test/bitmaps_test',
//     engine_scripts: 'backstop_data/engine_scripts',
//     html_report: 'backstop_data/light_theme/prioritycontainer_test/html_report',
//     ci_report: 'backstop_data/light_theme/prioritycontainer_test/ci_report',
//   },
//   report: ['browser'],
//   engine: 'puppeteer',
//   engineOptions: {
//     args: ['--no-sandbox'],
//   },
//   asyncCaptureLimit: 5,
//   asyncCompareLimit: 50,
//   debug: false,
//   debugWindow: false,
// };
