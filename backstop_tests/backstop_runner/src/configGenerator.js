const { COMPONENT_LIST, VIEW_PORTS, ALL_ID, THEME_LIST, CORPORATE_BITMAP_REFERENCE_PATH } = require('../../constants');
const generateComponentScenarios = require('./scenariosGenerator');

/**
 * create BS reports paths
 * @param {string} themePath
 * @param {string} componentPath
 * @returns {object} object with paths
 */
function getReportPaths(themePath, componentPath) {
  const genericPath = `${themePath}${componentPath}`;
  return {
    bitmaps_test: `backstop_data/results/${genericPath}bitmaps_test`,
    html_report: `backstop_data/results/${genericPath}html_report`,
    ci_report: `backstop_data/results/${genericPath}ci_report`,
    compare_data: `backstop_data/results/${genericPath}bitmaps_test/compare.json`,
  };
}

/**
 * Generate full BS configuration
 * @param {string[]} normalizedSelectedComponents
 * @param {string|null} theme
 * @returns {object} Backstop configuration
 */
function generateBackstopConfig({ components: normalizedSelectedComponents, theme = null, scope = 'neutral' }) {
  const componentPath =
    normalizedSelectedComponents.length < COMPONENT_LIST[scope]?.length
      ? `${normalizedSelectedComponents.join('_')}/`
      : 'allComponents/';
  const isCorporateScope = scope === 'corporate';
  let themePath = 'allThemeTests/';
  let testedThemes = THEME_LIST;
  if (isCorporateScope) {
    themePath = `corporate_theme/`;
    testedThemes = ['light']; // corporate theme is always light for now
  } else if (theme) {
    themePath = `${theme}_theme/`;
    testedThemes = [theme];
  }

  const allScenarios = testedThemes.flatMap((currentTheme) => {
    return generateComponentScenarios({ components: normalizedSelectedComponents, theme: currentTheme, scope });
  });

  return {
    id: ALL_ID,
    viewports: VIEW_PORTS,
    onBeforeScript: 'puppet/onBefore.js',
    onReadyScript: 'puppet/onReady.js',
    scenarios: allScenarios,
    paths: {
      bitmaps_reference: isCorporateScope ? CORPORATE_BITMAP_REFERENCE_PATH : `backstop_data/new_bitmaps_reference_all`,
      engine_scripts: 'backstop_data/engine_scripts',
      ...getReportPaths(themePath, componentPath),
    },
    report: ['browser'],
    engine: 'puppeteer',
    engineOptions: {
      executablePath: '/usr/bin/chromium-browser',
      args: ['--no-sandbox'],
    }, // '/usr/bin/google-chrome'
    asyncCaptureLimit: 10,
    asyncCompareLimit: 100,
    debug: true,
    debugWindow: false,
  };
}

module.exports = generateBackstopConfig;
