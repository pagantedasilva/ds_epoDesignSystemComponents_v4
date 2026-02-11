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
  const normalizedTheme = theme.toLowerCase();
  if (!themeList.includes(normalizedTheme)) {
    console.error(errors.THEME_NOT_SUPPORTED(theme, themeList));
    process.exit(1);
  }
}

module.exports = {
  validateComponents,
  validateTheme,
};
