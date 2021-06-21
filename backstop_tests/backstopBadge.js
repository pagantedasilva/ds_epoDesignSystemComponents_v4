module.exports = {
  id: 'Badge component visual tests',
  viewports: [
    {
      label: "phone_v",
      width: 320,
      height: 480
    },
    {
      label: "iPhone_v",
      width: 375,
      height: 667,
      deviceScaleFactor: 2.0,
      pageScaleFactor: 1.0,
      mobile: true,
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1"
    },
    {
      label: "tablet_h",
      width: 1024,
      height: 768
    },
    {
      label: "iPad_h",
      width: 1024,
      height: 768,
      deviceScaleFactor: 1.0,
      pageScaleFactor: 1.0,
      mobile: true,
      userAgent: "Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1"
    },
    {
      label: "desktop full HD",
      width: 1920,
      height: 1080
    }
  ],
  onBeforeScript: "puppet/onBefore.js",
  onReadyScript: "puppet/onReady.js",
  scenarios: [
    {
      label: "EPO DS - Badge red",
      url: "http://localhost:56266/iframe.html?id=information-badge--themes&args=&viewMode=story",
      selectors: ["#root span:first-child"],
      selectorExpansion: true,
      misMatchThreshold: 0,
      requireSameDimensions: true
    },
    {
      label: "EPO DS - Badge green",
      url: "http://localhost:56266/iframe.html?id=information-badge--themes&args=&viewMode=story",
      selectors: ["#root span:nth-child(2)"],
      selectorExpansion: true,
      misMatchThreshold: 0,
      requireSameDimensions: true
    },
    {
      label: "EPO DS - Badge grey",
      url: "http://localhost:56266/iframe.html?id=information-badge--themes&args=&viewMode=story",
      selectors: ["#root span:nth-child(3)"],
      selectorExpansion: true,
      misMatchThreshold: 0,
      requireSameDimensions: true
    },
  ],
  paths: {
    bitmaps_reference: 'backstop_data/badge_test/bitmaps_reference',
    bitmaps_test: 'backstop_data/badge_test/bitmaps_test',
    engine_scripts: "backstop_data/badge_test/engine_scripts",
    html_report: 'backstop_data/badge_test/html_report',
    ci_report: 'backstop_data/badge_test/ci_report'
  },
  report: ["browser"],
  engine: "puppeteer",
  engineOptions: {
    "args": ["--no-sandbox"]
  },
  asyncCaptureLimit: 5,
  asyncCompareLimit: 50,
  debug: false,
  debugWindow: false
};