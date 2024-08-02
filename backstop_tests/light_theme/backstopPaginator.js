// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
  id: 'Paginator light visual tests_',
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
      label: 'with default label',
      url: baseUrl + 'iframe.html?id=navigation-paginator--paginator-label&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with go to',
      url: baseUrl + 'iframe.html?id=navigation-paginator--paginator-go-to&args=&viewMode=story',
      selectors: ['#root'],
      keyPressSelectors: [{ selector: '#root input', keyPress: '0' }],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with go to label and border',
      url: baseUrl + 'iframe.html?id=navigation-paginator--paginator-go-to-label-with-border&args=&viewMode=story',
      selectors: ['#root'],
      keyPressSelectors: [{ selector: '#root input', keyPress: '0' }],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with items label',
      url: baseUrl + 'iframe.html?id=navigation-paginator--paginator-items-label&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['div[role="button"]', 'li[aria-label="20"]', 'button[aria-label="Next"]'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with buttons items and go to with border',
      url:
        baseUrl + 'iframe.html?id=navigation-paginator--paginator-buttons-items-go-to-with-border&args=&viewMode=story',
      selectors: ['#root'],
      clickSelector: 'span[class="p-paginator-pages"] button:nth-child(4)',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with toolbar',
      url: baseUrl + 'iframe.html?id=navigation-paginator--paginator-toolbar&args=&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with buttons items and go to',
      url:
        baseUrl +
        'iframe.html?id=navigation-paginator--playground-lite&args=paginatorTemplate:ButtonsItemsGoTo&viewMode=story',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/paginator_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/paginator_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/paginator_test/html_report',
    ci_report: 'backstop_data/light_theme/paginator_test/ci_report',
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
