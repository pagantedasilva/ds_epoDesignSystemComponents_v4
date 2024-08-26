// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
  id: 'Feedback dark visual tests_',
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
      label: 'with info message',
      url: baseUrl + 'iframe.html?id=overlays-feedback--playground-lite&args=&viewMode=story',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with success message',
      url: baseUrl + 'iframe.html?id=overlays-feedback--playground-lite&args=theme:positive;&viewMode=story',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with warning message',
      url: baseUrl + 'iframe.html?id=overlays-feedback--playground-lite&args=theme:warning;&viewMode=story',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with error message',
      url:
        baseUrl +
        'iframe.html?id=overlays-feedback--playground-lite&args=text:Feedback+message;theme:negative;title:Error&viewMode=story',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with phantom message',
      url:
        baseUrl +
        'iframe.html?id=overlays-feedback--playground-lite&args=title:Warning;text:Feedback+message;link:!null;phantom:true;theme:warning&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      // QA this test should be empty
      label: 'with autohide info message after 12 seconds',
      url: baseUrl + 'iframe.html?id=overlays-feedback-behaviours-autohide--autohide&args=&viewMode=story',
      postInteractionWait: 1000,
      delay: 12000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with autohide negative message after 12 seconds',
      url:
        baseUrl + 'iframe.html?id=overlays-feedback-behaviours-autohide--autohide&args=theme:negative&viewMode=story',
      postInteractionWait: 1000,
      delay: 12000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with autohide warning message after 12 seconds',
      url: baseUrl + 'iframe.html?id=overlays-feedback-behaviours-autohide--autohide&args=theme:warning&viewMode=story',
      postInteractionWait: 1000,
      delay: 12000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with autohide positive message after 12 seconds',
      url:
        baseUrl + 'iframe.html?id=overlays-feedback-behaviours-autohide--autohide&args=theme:positive&viewMode=story',
      postInteractionWait: 1000,
      delay: 12000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with long text',
      url: baseUrl + 'iframe.html?id=overlays-feedback-theme-and-layout-max-length--max-length&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with long text and no ellipsis',
      url:
        baseUrl +
        'iframe.html?id=overlays-feedback-theme-and-layout-multiline-with-no-ellipsis--multiline-with-no-ellipsis&args=&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with tooltip',
      url: baseUrl + 'iframe.html?id=overlays-feedback-theme-and-layout-tooltip--tooltip&args=&viewMode=story',
      hoverSelector: '#bui1__anchor',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/dark_theme/feedback_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/dark_theme/feedback_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/dark_theme/feedback_test/html_report',
    ci_report: 'backstop_data/dark_theme/feedback_test/ci_report',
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
