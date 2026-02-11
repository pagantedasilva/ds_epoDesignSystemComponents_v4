jest.mock('../../constants', () => ({
  COMPONENT_LIST: ['Button', 'Avatar'],
  THEME_LIST: ['light', 'dark'],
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

const generateComponentScenarios = require('../src/scenariosGenerator');
const { COMPONENT_LIST, THEME_LIST } = require('../../constants');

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
    const allComponents = COMPONENT_LIST.map((c) => c.toLowerCase());
    const expectedScenarios = [scenarioMap.light_button, scenarioMap.light_avatar];

    const scenarios = generateComponentScenarios(allComponents, 'light');

    expect(scenarios).toHaveLength(2);
    expect(scenarios).toEqual(expectedScenarios);
    expect(scenarios.some((s) => s.onReadyScript === scenarioMap.light_button.onReadyScript)).toBeTruthy();
    expect(scenarios.every((s) => s.onReadyScript !== scenarioMap.dark_button.onReadyScript)).toBeTruthy();
  });

  test('should generate scenarios for a single component and a specific theme', () => {
    const componentList = ['button'];
    const theme = 'dark';
    const expectedScenario = scenarioMap.dark_button;

    const scenarios = generateComponentScenarios(componentList, theme);

    expect(scenarios).toHaveLength(1);
    expect(scenarios).toEqual([expectedScenario]);
  });

  test('should return an empty array and log an error for a non-existent component', () => {
    const invalidComponentList = ['non-existent-component'];
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const scenarios = generateComponentScenarios(invalidComponentList, 'light');

    expect(scenarios).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalledWith("Component 'non-existent-component' not found.");
    consoleErrorSpy.mockRestore();
  });
});
