// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
  id: 'Card light visual tests_',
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
  onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',
  scenarios: [
    {
      label: 'with compact mode',
      url: baseUrl + 'iframe.html?id=information-card--playground-lite&args=size:compact&viewMode=story',
      hideSelectors: ['img'],
      selectors: ['viewport'],
      postInteractionWait: 1000,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with expanded mode',
      url: baseUrl + 'iframe.html?id=information-card-behaviours-expanded-2--expanded-2&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with custom header',
      url: baseUrl + 'iframe.html?id=information-card-patterns-header--header&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with no header',
      url: baseUrl + 'iframe.html?id=information-card-variants-no-header--no-header&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with no separator',
      url: baseUrl + 'iframe.html?id=information-card-variants-no-separator--no-separator&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/card_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/card_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/card_test/html_report',
    ci_report: 'backstop_data/light_theme/card_test/ci_report',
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
