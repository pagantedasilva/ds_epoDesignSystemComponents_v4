const baseUrl = require('../constants.js').BASE_CORPORATE_URL;

module.exports = {
  id: 'Button corporate visual tests_',
  onBeforeScript: 'puppet/onBefore.js',
  onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',

  scenarios: [
    {
      label: 'with different sizes', // TODO revise, was added for testing corporate runner, not a proper scenario
      url: baseUrl + 'iframe.html?id=basics-button-themeandlayout-sizes--sizes&viewMode=story',
      readySelector: '#root button',
      delay: 500,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
};
