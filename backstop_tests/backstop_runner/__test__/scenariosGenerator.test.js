jest.mock('../../constants', () => ({
  COMPONENT_LIST: { neutral: ['Button', 'Avatar'], corporate: ['Button'] },
  THEME_LIST: ['light', 'dark'],
  CORPORATE_SCENARIOS_DIR: 'corporate_theme',
}));

jest.mock('../helpers/validators', () => ({
  validateTheme: jest.fn(),
}));

jest.mock('../../light_theme/backstopButton', () => ({
  id: 'Button_',
  onReadyScript: 'scripts/light-theme-ready.js',
  scenarios: [{ label: 'state-default', url: '/components/button/default' }],
}));

jest.mock('../../dark_theme/backstopButton', () => ({
  id: 'Button_',
  onReadyScript: 'scripts/dark-theme-ready.js',
  scenarios: [{ label: 'state-default', url: '/components/button/dark' }],
}));

jest.mock('../../light_theme/backstopAvatar', () => ({
  id: 'Avatar_',
  scenarios: [{ label: 'state-default', url: '/components/avatar/default' }],
}));

jest.mock(
  '../../corporate_theme/backstopButton',
  () => ({
    id: 'Button_',
    onReadyScript: 'scripts/corporate-theme-ready.js',
    scenarios: [{ label: 'state-default', url: '/components/button/corporate' }],
  }),
  { virtual: true }
);

const generateComponentScenarios = require('../src/scenariosGenerator');
const { validateTheme } = require('../helpers/validators');
const { COMPONENT_LIST } = require('../../constants');

const scenarioMap = {
  light_button: {
    onReadyScript: 'scripts/light-theme-ready.js',
    label: 'Button_state-default',
    url: '/components/button/default',
  },
  dark_button: {
    onReadyScript: 'scripts/dark-theme-ready.js',
    label: 'Button_state-default',
    url: '/components/button/dark',
  },
  corporate_button: {
    onReadyScript: 'scripts/corporate-theme-ready.js',
    label: 'Button_state-default',
    url: '/components/button/corporate',
  },
  light_avatar: {
    onReadyScript: undefined,
    label: 'Avatar_state-default',
    url: '/components/avatar/default',
  },
};

describe('scenarioListSetup', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should generate scenarios for all components with default (light) theme', () => {
    const allComponents = COMPONENT_LIST.neutral.map((c) => c.toLowerCase());
    const expectedScenarios = [scenarioMap.light_button, scenarioMap.light_avatar];

    const scenarios = generateComponentScenarios({ components: allComponents, theme: 'light' });

    expect(scenarios).toHaveLength(2);
    expect(scenarios).toEqual(expectedScenarios);
    expect(scenarios.some((s) => s.onReadyScript === scenarioMap.light_button.onReadyScript)).toBeTruthy();
    expect(scenarios.every((s) => s.onReadyScript !== scenarioMap.dark_button.onReadyScript)).toBeTruthy();
  });

  test('should generate scenarios for a single component and a specific theme', () => {
    const componentList = ['button'];
    const theme = 'dark';
    const expectedScenario = scenarioMap.dark_button;

    const scenarios = generateComponentScenarios({ components: componentList, theme: theme });

    expect(scenarios).toHaveLength(1);
    expect(scenarios).toEqual([expectedScenario]);
  });

  test('should generate scenarios from corporate directory for corporate scope', () => {
    const scenarios = generateComponentScenarios({ components: ['button'], scope: 'corporate' });

    expect(scenarios).toEqual([scenarioMap.corporate_button]);
    expect(validateTheme).not.toHaveBeenCalled();
  });

  test('should return an empty array and log an error for a non-existent component', () => {
    const invalidComponentList = ['non-existent-component'];
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const scenarios = generateComponentScenarios({ components: invalidComponentList, theme: 'light' });

    expect(scenarios).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalledWith("Component 'non-existent-component' not found.");
    consoleErrorSpy.mockRestore();
  });
});
