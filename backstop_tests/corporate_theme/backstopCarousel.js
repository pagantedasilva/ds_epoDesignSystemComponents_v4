const baseUrl = require('../constants.js').BASE_CORPORATE_URL;

module.exports = {
  id: 'Carousel corporate visual tests_',
  onBeforeScript: 'puppet/onBefore.js',
  onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',

  scenarios: [
    {
      label: 'with inverted type', // TODO revise, was added for testing corporate runner, not a proper scenario
      url: baseUrl + 'iframe.html?id=navigation-carousel--playground&args=type:inverted&viewMode=story',
      readySelector: '#root .p-carousel-content',
      delay: 500,
      selectorExpansion: true,
      misMatchThreshold: 0.1,
      requireSameDimensions: true,
    },
  ],
};
