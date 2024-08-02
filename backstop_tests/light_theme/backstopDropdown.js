// get Base URL from allTestsFilename.js
const baseUrl = require('../allTestsFilename.js').baseUrl;

module.exports = {
  id: 'Dropdown light visual tests_',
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
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=&viewMode=story',
      clickSelector: '.icon-keyboard_arrow_down',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with preset combo mode',
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=preset:combo&viewMode=story',
      clickSelector: '.icon-keyboard_arrow_down',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    //Themes
    //QA clearable arg/prop not working
    {
      label: 'with error theme',
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=error:true;clearable:false;&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with positive theme',
      url:
        baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=positive:true;clearable:false;&viewMode=story',
      selectors: ['#root'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    //Sizes
    {
      label: 'with mini size',
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=size:mini&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with compact size',
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=size:compact&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    //Variant(s)
    {
      label: 'with filter variant',
      url: baseUrl + 'iframe.html?id=forms-dropdown-variants--filter&args=&viewMode=story',
      selectors: ['#root'],
      clickSelector: '#root input',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with multi-select mode after adding option',
      url: baseUrl + 'iframe.html?id=forms-dropdown--playground-lite&args=preset:multi&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down', 'li:nth-child(3) span:nth-child(3)'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with multi-select-search mode after applying tags',
      url: baseUrl + 'iframe.html?id=forms-dropdown-variants--multi-search&args=&viewMode=story',
      onReadyScript: 'puppet/custom/light_theme/dropdownMultiselectCustomTag.js',
      readySelector: 'div#bui3',
      postInteractionWait: 2000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with custom width item list',
      url: baseUrl + 'iframe.html?id=forms-dropdown-variants--custom-width-item-list&args=&viewMode=story',
      keyPressSelectors: [{ selector: '#root input', keyPress: 'e' }],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    // Patterns
    {
      label: 'with custom selected item list',
      url:
        baseUrl +
        'iframe.html?id=forms-dropdown-patterns-custom-selected-item-list--custom-selected-item-list&args=&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with custom selected label',
      url:
        baseUrl +
        'iframe.html?id=forms-dropdown-patterns-custom-selected-label--custom-selected-label&args=&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with start enhancer label info',
      url:
        baseUrl +
        'iframe.html?id=forms-dropdown-patterns-start-enhancer-label-info--start-enhancer-label-info&args=&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with start enhancer status',
      url:
        baseUrl +
        'iframe.html?id=forms-dropdown-patterns-start-enhancer-status--start-enhancer-status&args=&viewMode=story',
      clickSelectors: ['.icon-keyboard_arrow_down'],
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
    {
      label: 'with items after depending on label',
      url:
        baseUrl +
        'iframe.html?id=forms-dropdown-patterns-end-enhancer-label-info--end-enhancer-label-info&args=&viewMode=story',
      clickSelector: '.icon-keyboard_arrow_down',
      postInteractionWait: 1000,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/dropdown_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/dropdown_test/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/dropdown_test/html_report',
    ci_report: 'backstop_data/light_theme/dropdown_test/ci_report',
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
