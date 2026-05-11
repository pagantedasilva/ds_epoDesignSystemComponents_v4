// get Base URL from allTestsFilename.js
const baseUrl = require('../constants.js').BASE_URL;

module.exports = {
  id: 'Sidebar light visual tests_',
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
      label: 'default mode',
      url: baseUrl + 'iframe.html?id=navigation-sidebar--playground-lite&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with multiple top and bottom links',
      url:
        baseUrl +
        'iframe.html?id=navigation-sidebar--playground-lite&args=defaultIsCollapsed:true;collapseButtonPlacement:bottom&viewMode=story',
      selectors: ['#root'],
      clickSelector: 'button[aria-label="collapse"]',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    // {
    //   label: 'with menu item',
    //   url: baseUrl + 'iframe.html?id=navigation-sidebar-patterns-submenus--submenus&args=&viewMode=story',
    //   selectors: ['#root'],
    //   clickSelectors: ['i.icon-expand_area', '#sidebar-item-1-item-trigger'],
    //   postInteractionWait: 1000,
    //   selectorExpansion: true,
    //   misMatchThreshold: 0.1,
    //   requireSameDimensions: true,
    // },
    {
      label: 'with special options',
      url:
        baseUrl + 'iframe.html?id=navigation-sidebar-behaviours-special-options--special-options&args=&viewMode=story',
      selectors: ['#root'],
      clickSelectors: ['button[aria-label="collapse"]', 'button[data-epo="epo-sidebar-item"]'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    /*{
      label: 'with overlay mode and hover on sidebar',
      url:
        baseUrl + 'iframe.html?id=navigation-sidebar-theme-and-layout-overlay-mode--overlay-mode&args=&viewMode=story',
      selectors: ['#root'],
      hoverSelector: ['div[data-epo="epo-sidebar-30x"]'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },*/
    {
      label: 'with diferent menu sizing',
      url: baseUrl + 'iframe.html?id=navigation-sidebar-theme-and-layout-sizing--sizing&args=&viewMode=story',
      selectors: ['#root'],
      clickSelector: ['button[aria-label="collapse"]'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/sidebar_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/sidebar_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/sidebar_test/html_report',
    ci_report: 'backstop_data/light_theme/sidebar_test/ci_report',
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
