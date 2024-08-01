// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
  id: 'Treeview light visual tests_',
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
      label: 'with compact size',
      url: baseUrl + 'iframe.html?id=navigation-treeview--playground-lite&args=size:compact&viewMode=story',
      clickSelectors: ['#root li:nth-child(2)'],
      selectors: ['viewport'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'opens twice basic menu',
      url: baseUrl + 'iframe.html?id=navigation-treeview-theme-and-layout-basic--basic&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['#root li:nth-child(2)', '#root li:nth-child(4)'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'click disable button and opens directory menu',
      url:
        baseUrl + 'iframe.html?id=navigation-treeview-theme-and-layout-directories--directories&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['#root li:nth-child(2) > div > div > div > button', '#root li:nth-child(2)'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'multiselect with disable button',
      url:
        baseUrl +
        'iframe.html?id=navigation-treeview-theme-and-layout-multiselect-option-01--multiselect-option-01&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: [
        '#root li:nth-child(2) i:first-child',
        '#root li:nth-child(3) button:last-child',
        '#root li:nth-child(2) i:last-child',
      ],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'multiselect with edit button',
      url:
        baseUrl +
        'iframe.html?id=navigation-treeview-theme-and-layout-multiselect-option-02--multiselect-option-02&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: [
        '#root li:nth-child(3) i:first-child',
        '#root li:nth-child(3) i:last-child',
        '#root li:nth-child(4) i:first-child',
        '#root li:nth-child(4) button:first-child',
      ],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'multiselect with coloured numbers',
      url:
        baseUrl +
        'iframe.html?id=navigation-treeview-theme-and-layout-select-and-multiselect-option--select-and-multiselect-option&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: [
        '#root li:nth-child(1) > div > div > i.icon-keyboard_arrow_right',
        '#root li:nth-child(5) i:first-child',
      ],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/treeview_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/treeview_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/treeview_test/html_report',
    ci_report: 'backstop_data/light_theme/treeview_test/ci_report',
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
