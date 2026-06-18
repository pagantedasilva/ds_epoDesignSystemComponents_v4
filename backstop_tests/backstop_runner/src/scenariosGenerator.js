const { THEME_LIST, COMPONENT_LIST, CORPORATE_SCENARIOS_DIR } = require('../../constants');
const { validateTheme } = require('../helpers/validators');

/**
 * Add prefix to label and specific preScripts for scenario if provided in component config
 * @param {object} componentTestSet.
 * @returns {object[]} formated component scenario list
 */
function modifyComponentScenarios(componentTestSet) {
  const { onReadyScript, scenarios, id } = componentTestSet;
  return scenarios.map((scenario) => {
    return {
      onReadyScript: scenario?.onReadyScript ?? onReadyScript,
      ...scenario,
      label: id + scenario.label,
    };
  });
}

/**
 * Generate scenarios for BS based on component list and theme
 * @param {string[]} normalizedSelectedComponents
 * @param {string} theme
 * @returns {object[]} scenarios array
 */
function generateComponentScenarios({ components: normalizedSelectedComponents, theme = 'light', scope = 'neutral' }) {
  if (scope !== 'corporate') {
    validateTheme(theme, THEME_LIST);
  }
  return normalizedSelectedComponents.flatMap((cmp) => {
    const component = COMPONENT_LIST[scope]?.find((c) => c.toLowerCase() === cmp);
    if (!component) {
      console.error(`Component '${cmp}' not found.`);
      return [];
    }
    const scenariosPath =
      scope === 'corporate'
        ? `../../${CORPORATE_SCENARIOS_DIR}/backstop${component}`
        : `../../${theme}_theme/backstop${component}`;
    const componentTestSet = require(scenariosPath);
    return modifyComponentScenarios(componentTestSet);
  });
}

module.exports = generateComponentScenarios;
