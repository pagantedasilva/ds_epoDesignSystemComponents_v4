jest.mock('../../constants', () => ({
  COMPONENT_LIST: { neutral: ['Avatar', 'Button', 'Card'], corporate: ['Button', 'Carousel'] },
  THEME_LIST: ['light', 'dark'],
  SCOPE_LIST: ['neutral', 'corporate'],
  CORPORATE_BITMAP_REFERENCE_PATH: 'backstop_data/corporate_bitmap_references',
  VIEW_PORTS: [
    { label: 'phone', width: 320, height: 480 },
    { label: 'desktop', width: 1024, height: 768 },
  ],
  ALL_ID: 'backstop_all_themes_all_components',
}));
jest.mock('../src/scenariosGenerator');

const generateBackstopConfig = require('../src/configGenerator');
const { COMPONENT_LIST, VIEW_PORTS, ALL_ID } = require('../../constants');
const generateComponentScenarios = require('../src/scenariosGenerator');

describe('generateBackstopConfig', () => {
  const normalizedComponentList = COMPONENT_LIST.neutral.map((c) => c.toLowerCase());

  beforeEach(() => {
    generateComponentScenarios.mockClear();
  });

  test('should generate default configuration when no arguments are provided', () => {
    generateComponentScenarios.mockReturnValue([{ label: 'scenario1' }]);
    const config = generateBackstopConfig({ components: normalizedComponentList });
    expect(generateComponentScenarios).toHaveBeenCalledTimes(2);
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedComponentList,
      theme: 'light',
      scope: 'neutral',
    });
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedComponentList,
      theme: 'dark',
      scope: 'neutral',
    });

    expect(config.id).toBe(ALL_ID);
    expect(config.viewports).toEqual(VIEW_PORTS);
    expect(config.scenarios).toEqual([{ label: 'scenario1' }, { label: 'scenario1' }]);
    expect(config.paths.bitmaps_test).toContain('backstop_data/results/allThemeTests/allComponents/bitmaps_test');
    expect(config.paths.html_report).toContain('backstop_data/results/allThemeTests/allComponents/html_report');
    expect(config.paths.bitmaps_reference).toBe('backstop_data/new_bitmaps_reference_all');
  });

  test('should generate configuration for a single component and a specific theme', () => {
    const normalizedSelectedComponents = ['button'];
    const selectedTheme = 'dark';
    generateComponentScenarios.mockReturnValueOnce([{ label: 'button-dark-test' }]);

    const config = generateBackstopConfig({ components: normalizedSelectedComponents, theme: selectedTheme });
    expect(generateComponentScenarios).toHaveBeenCalledTimes(1);
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedSelectedComponents,
      theme: selectedTheme,
      scope: 'neutral',
    });

    expect(config.paths.bitmaps_test).toContain('backstop_data/results/dark_theme/button/bitmaps_test');
    expect(config.paths.html_report).toContain('backstop_data/results/dark_theme/button/html_report');
    expect(config.scenarios).toEqual([{ label: 'button-dark-test' }]);
  });

  test('should generate corporate configuration with corporate reference path', () => {
    const normalizedSelectedComponents = ['button'];
    generateComponentScenarios.mockReturnValueOnce([{ label: 'button-corporate-test' }]);

    const config = generateBackstopConfig({ components: normalizedSelectedComponents, scope: 'corporate' });
    expect(generateComponentScenarios).toHaveBeenCalledTimes(1);
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedSelectedComponents,
      theme: 'light',
      scope: 'corporate',
    });

    expect(config.paths.bitmaps_reference).toBe('backstop_data/corporate_bitmap_references');
    expect(config.paths.bitmaps_test).toContain('backstop_data/results/corporate_theme/button/bitmaps_test');
    expect(config.paths.html_report).toContain('backstop_data/results/corporate_theme/button/html_report');
    expect(config.scenarios).toEqual([{ label: 'button-corporate-test' }]);
  });

  test('should generate configuration for multiple components with default theme', () => {
    const normalizedSelectedComponents = ['button', 'card'];
    generateComponentScenarios.mockReturnValueOnce([{ label: 'button-light' }]);
    generateComponentScenarios.mockReturnValueOnce([{ label: 'card-light' }]);
    generateComponentScenarios.mockReturnValueOnce([{ label: 'button-dark' }]);
    generateComponentScenarios.mockReturnValueOnce([{ label: 'card-dark' }]);

    const config = generateBackstopConfig({ components: normalizedSelectedComponents });
    expect(config.paths.bitmaps_test).toContain('backstop_data/results/allThemeTests/button_card/bitmaps_test');
    expect(config.paths.html_report).toContain('backstop_data/results/allThemeTests/button_card/html_report');

    expect(generateComponentScenarios).toHaveBeenCalledTimes(2);
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedSelectedComponents,
      theme: 'light',
      scope: 'neutral',
    });
    expect(generateComponentScenarios).toHaveBeenCalledWith({
      components: normalizedSelectedComponents,
      theme: 'dark',
      scope: 'neutral',
    });
  });
});
