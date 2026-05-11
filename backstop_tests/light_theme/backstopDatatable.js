// get Base URL from allTestsFilename.js
const baseUrl = require('../constants.js').BASE_URL;

const defaultScenario = {
  readySelector: 'div.p-datatable',
  delay: 500,
  selectorExpansion: true,
  misMatchThreshold: 0.1,
  requireSameDimensions: true,
};

module.exports = {
  id: 'DataTable light visual tests_',

  viewports: [
    { label: 'XS', width: 320, height: 480 },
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
    { label: 'MD', width: 768, height: 1024 },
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
    { label: 'XL2', width: 1920, height: 1080 },
  ],

  onBeforeScript: 'puppet/onBefore.js',
  onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',

  scenarios: [
    {
      ...defaultScenario,
      label: 'with DataTable Info - default',
      url: baseUrl + 'iframe.html?id=information-datatable--info&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DataTable Info - hover table line',
      url: baseUrl + 'iframe.html?id=information-datatable--info&viewMode=story',
      hoverSelector: 'table > tbody > tr[role="row"]',
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'after selecting filters',
      url: baseUrl + 'iframe.html?id=information-datatable--filter&args=&viewMode=story',
      keyPressSelectors: [
        {
          selector: "input[placeholder='Year contains']",
          keyPress: '1',
        },
        {
          selector: "input[role='combobox']",
          keyPress: 'a',
        },
      ],
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'with DataTable Filter - default',
      url: baseUrl + 'iframe.html?id=information-datatable--filter&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DataTable Filter - hover table line',
      url: baseUrl + 'iframe.html?id=information-datatable--filter&viewMode=story',
      hoverSelector: '#root div:first-child div div div div table tbody tr:nth-child(3)',
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'with DataTable Expands - open',
      url: baseUrl + 'iframe.html?id=information-datatable-expands--expand&viewMode=story',
      clickSelector: '#root div:first-child div div div table tbody tr:nth-child(3) button',
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'with DataTable Groups - default',
      url: baseUrl + 'iframe.html?id=information-datatable-groups--row-groups&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DataTable Selection Basic - select',
      url: baseUrl + 'iframe.html?id=information-datatable-selection-multiple--multiple&viewMode=story',
      clickSelector: '#root div:first-child div div div div:first-child table tbody tr:nth-child(2)',
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'with DataTable Selection Checkbox - select one',
      url: baseUrl + 'iframe.html?id=information-datatable-selection-checkbox--checkbox&viewMode=story',
      clickSelectors: ['#root div:first-child div div div div:first-child table tbody tr:nth-child(2)'],
      postInteractionWait: 500,
    },
    {
      ...defaultScenario,
      label: 'with DataTable Variants - sizes',
      url: baseUrl + 'iframe.html?id=information-datatable-themeandlayout-sizes--sizes&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DataTable Variants - borders',
      url: baseUrl + 'iframe.html?id=information-datatable-themeandlayout-borders--borders&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DataTable Variants - stripped',
      url: baseUrl + 'iframe.html?id=information-datatable-themeandlayout-stripped--stripped&viewMode=story',
    },
    {
      ...defaultScenario,
      label: 'with DragAndDrop rows',
      url: baseUrl + 'iframe.html?id=information-datatable--drag-and-drop&viewMode=story',
      selectors: ['viewport'],
    },
    {
      ...defaultScenario,
      label: 'behaviour columns resize',
      url: baseUrl + 'iframe.html?id=information-datatable-behaviors--columns-resize&viewMode=story',
      selectors: ['viewport'],
    },
    {
      ...defaultScenario,
      label: 'behaviour columns hide',
      url: baseUrl + 'iframe.html?id=information-datatable-behaviors--columns-hide&viewMode=story',
      selectors: ['viewport'],
    },
    {
      ...defaultScenario,
      label: 'with actions',
      url: baseUrl + 'iframe.html?id=information-datatable--actions&viewMode=story',
      selectors: ['viewport'],
    },
  ],

  paths: {
    bitmaps_reference: 'backstop_data/light_theme/datatable_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/datatable_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/datatable_test/html_report',
    ci_report: 'backstop_data/light_theme/datatable_test/ci_report',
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
