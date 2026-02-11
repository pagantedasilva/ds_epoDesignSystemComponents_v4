// get Base URL from allTestsFilename.js
const baseUrl = require('../constants.js').BASE_URL;

module.exports = {
  id: 'Checkbox light visual tests_',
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
      label: 'with default mode',
      url: baseUrl + 'iframe.html?id=forms-checkbox--playground&args=checked:true&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with horizontal layout',
      url: baseUrl + 'iframe.html?id=forms-checkbox-patterns-horizontal-layout--horizontal-layout&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with vertical layout',
      url: baseUrl + 'iframe.html?id=forms-checkbox-patterns-vertical-layout--vertical-layout&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'after selecting nested group layout',
      url: baseUrl + 'iframe.html?id=forms-checkbox-patterns-nested-groups--nested-groups&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['input'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'nested group with panels',
      url:
        baseUrl +
        'iframe.html?id=forms-checkbox-patterns-nested-groups-with-panels--nested-groups-with-panels&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'nested group with panels after clicking 2nd checkbox',
      url:
        baseUrl +
        'iframe.html?id=forms-checkbox-patterns-nested-groups-with-panels--nested-groups-with-panels&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['section div div div label input'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'nested group with panels after clicking subpanel checkbox',
      url:
        baseUrl +
        'iframe.html?id=forms-checkbox-patterns-nested-groups-with-panels--nested-groups-with-panels&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['section div div:nth-child(2) div div div div label input'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with icon variant after clicking the first icon',
      url: baseUrl + 'iframe.html?id=forms-checkbox-variants-icons--icons&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['#root i:first-child'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/checkbox_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/checkbox_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/checkbox_test/html_report',
    ci_report: 'backstop_data/light_theme/checkbox_test/ci_report',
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
