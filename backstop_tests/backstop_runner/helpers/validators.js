const process = require('node:process');
const { errors } = require('./messages');

/**
 * Component list validation
 * @param {string[]} selectedComponents - selected components
 * @param {string[]} componentList - available components
 */
function validateComponents(selectedComponents, componentList) {
  const normalizedComponentList = componentList.map((c) => c.trim().toLowerCase());
  selectedComponents.forEach((component) => {
    if (!normalizedComponentList.includes(component)) {
      console.error(errors.COMPONENT_NOT_FOUND(component, componentList));
      process.exit(1);
    }
  });
}

/**
 * Theme validation
 * @param {string} theme - selected theme
 * @param {string[]} themeList - available themes
 * @returns {string} normalized theme
 */
function validateTheme(theme, themeList) {
  if (!theme) {
    return;
  }
  const normalizedTheme = theme.toLowerCase();
  if (!themeList.includes(normalizedTheme)) {
    console.error(errors.THEME_NOT_SUPPORTED(theme, themeList));
    process.exit(1);
  }
}

/**
 * Scope validation
 * @param {string} scope - selected scope
 * @param {string[]} scopeList - available scopes
 */
function validateScope(scope, scopeList) {
  const normalizedScope = scope.toLowerCase();
  if (!scopeList.includes(normalizedScope)) {
    console.error(errors.SCOPE_NOT_SUPPORTED(scope, scopeList));
    process.exit(1);
  }
}

module.exports = {
  validateComponents,
  validateTheme,
  validateScope,
};
