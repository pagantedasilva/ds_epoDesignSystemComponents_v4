jest.mock('node:util', () => ({
  parseArgs: jest.fn(),
}));
jest.mock('backstopjs');
jest.mock('../src/configGenerator');
jest.mock('../helpers/validators', () => ({
  validateComponents: jest.fn(),
  validateTheme: jest.fn(),
  validateScope: jest.fn(),
}));
jest.mock('../../constants', () => ({
  COMPONENT_LIST: { neutral: ['Avatar', 'Badge', 'Button'], corporate: ['Button', 'Carousel'] },
  VIEW_PORTS: [
    {
      label: 'XS',
      width: 320,
      height: 480,
    },
  ],
  THEME_LIST: ['light', 'dark'],
  SCOPE_LIST: ['neutral', 'corporate'],
  ALL_ID: 'All',
}));

const backstop = require('backstopjs');
const { parseArgs } = require('node:util');
const { errors, success, logs } = require('../helpers/messages');
const generateBackstopConfig = require('../src/configGenerator');
const { validateTheme, validateScope } = require('../helpers/validators');

describe('BS testsRunner', () => {
  let originalExit;
  let originalConsoleLog;
  let originalConsoleError;
  let runBackstop;

  beforeAll(() => {
    runBackstop = require('../src/testsRunner');
  });

  beforeEach(() => {
    jest.clearAllMocks();
    originalExit = process.exit;
    originalConsoleLog = console.log;
    originalConsoleError = console.error;
    console.log = jest.fn();
    console.error = jest.fn();
    process.exit = jest.fn();

    backstop.mockClear();
    generateBackstopConfig.mockClear();
  });

  afterEach(() => {
    process.exit = originalExit;
    console.log = originalConsoleLog;
    console.error = originalConsoleError;
  });

  describe('BS actions', () => {
    test('should run "test" action when default flag (--t) is used', async () => {
      parseArgs.mockReturnValue({ values: { t: true } });

      const mockConfig = { id: 'test-config' };
      generateBackstopConfig.mockReturnValueOnce(mockConfig);
      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'all themes', 'neutral'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: undefined });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });

    test('should run "reference" action when --r flag is used', async () => {
      parseArgs.mockReturnValue({ values: { r: true } });

      const mockConfig = { id: 'ref-config' };
      generateBackstopConfig.mockReturnValueOnce(mockConfig);

      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.GENERATING_REFERENCE('all', 'all themes', 'neutral'));
      expect(backstop).toHaveBeenCalledWith('reference', { config: mockConfig, filter: undefined, i: false });
      expect(console.log).toHaveBeenCalledWith(success.REFERENCE_GENERATED);
    });

    test('should run "approve" action when --a flag is used', async () => {
      parseArgs.mockReturnValue({
        values: {
          t: false,
          r: false,
          a: true,
        },
      });
      generateBackstopConfig.mockReturnValueOnce({ id: 'approve-config' });
      await runBackstop();

      expect(backstop).toHaveBeenCalledTimes(2);
      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_APPROVE('all', 'all themes', 'neutral'));
      expect(backstop).toHaveBeenNthCalledWith(1, 'test', expect.any(Object));
      expect(backstop).toHaveBeenNthCalledWith(2, 'approve', expect.any(Object));
      expect(console.log).toHaveBeenCalledWith(success.APPROVE_COMPLETED);
    });

    test('should handle unknown action from --action argument', async () => {
      parseArgs.mockReturnValue({ values: { action: 'unknown_action' } });

      await runBackstop();

      expect(backstop).not.toHaveBeenCalled();
      expect(console.error).toHaveBeenCalledWith(errors.UNKNOWN_ACTION('unknown_action'));
      expect(process.exit).toHaveBeenCalledWith(1);
    });
  });

  describe('BS runner arguments', () => {
    test('should run tests only for components', async () => {
      parseArgs.mockReturnValue({
        values: { t: true, components: 'Badge,avatar' },
      });
      const mockConfig = { id: 'badge-avatar-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('badge, avatar', 'all themes', 'neutral'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: undefined });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });

    test('should run tests only for defined theme', async () => {
      const mockTheme = 'light';
      parseArgs.mockReturnValue({
        values: { theme: mockTheme, t: true },
      });
      const mockConfig = { id: 'badge-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', mockTheme, 'neutral'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: undefined });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });

    test('should run tests with applied filter', async () => {
      const mockFilter = 'on clicking';
      parseArgs.mockReturnValue({
        values: { t: true, filter: mockFilter },
      });
      const mockConfig = { id: 'filter-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'all themes', 'neutral'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: mockFilter });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });

    test('should run corporate scope and skip theme validation', async () => {
      parseArgs.mockReturnValue({
        values: { t: true, scope: 'corporate', components: 'button' },
      });
      const mockConfig = { id: 'corporate-button-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(generateBackstopConfig).toHaveBeenCalledWith({
        components: ['button'],
        scope: 'corporate',
        theme: 'light',
      });
      expect(validateScope).toHaveBeenCalledWith('corporate', ['neutral', 'corporate']);
      expect(validateTheme).not.toHaveBeenCalled();
      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('button', 'light', 'corporate'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: undefined });
    });

    test('should run all components for corporate scope', async () => {
      parseArgs.mockReturnValue({
        values: { t: true, scope: 'corporate', components: 'button,Carousel' },
      });
      const mockConfig = { id: 'corporate-button-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(generateBackstopConfig).toHaveBeenCalledWith({
        components: ['button', 'carousel'],
        scope: 'corporate',
        theme: 'light',
      });
      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'light', 'corporate'));
    });

    test('should normalize explicit neutral scope and keep all-theme behavior', async () => {
      parseArgs.mockReturnValue({
        values: { t: true, scope: 'neutral' },
      });
      const mockConfig = { id: 'neutral-config' };
      generateBackstopConfig.mockReturnValue(mockConfig);
      await runBackstop();

      expect(generateBackstopConfig).toHaveBeenCalledWith({
        components: ['avatar', 'badge', 'button'],
        scope: 'neutral',
        theme: null,
      });
      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'all themes', 'neutral'));
    });
  });

  test('should call process.exit(1) with error message', async () => {
    // no cli args
    parseArgs.mockReturnValue();

    await runBackstop();
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining(`❌ Error during running backstop tests: TypeError: Cannot destructure property 'values'`)
    );
  });
});
