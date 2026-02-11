jest.mock('node:util', () => ({
  parseArgs: jest.fn(),
}));
jest.mock('backstopjs');
jest.mock('../src/configGenerator');
jest.mock('../helpers/validators', () => ({
  validateComponents: jest.fn(),
  validateTheme: jest.fn(),
}));
jest.mock('../../constants', () => ({
  COMPONENT_LIST: ['Avatar', 'Badge', 'Button'],
  VIEW_PORTS: [
    {
      label: 'XS',
      width: 320,
      height: 480,
    },
  ],
  THEME_LIST: ['light', 'dark'],
  ALL_ID: 'All',
}));

const backstop = require('backstopjs');
const { parseArgs } = require('node:util');
const { errors, success, logs } = require('../helpers/messages');
const generateBackstopConfig = require('../src/configGenerator');

describe('BS testsRunner', () => {
  let originalExit;
  let originalConsoleLog;
  let originalConsoleError;
  let runBackstop;

  beforeAll(() => {
    runBackstop = require('../src/testsRunner');
  });

  beforeEach(() => {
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

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'all themes'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: undefined });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });

    test('should run "reference" action when --r flag is used', async () => {
      parseArgs.mockReturnValue({ values: { r: true } });

      const mockConfig = { id: 'ref-config' };
      generateBackstopConfig.mockReturnValueOnce(mockConfig);

      await runBackstop();

      expect(console.log).toHaveBeenCalledWith(logs.GENERATING_REFERENCE('all', 'all themes'));
      expect(backstop).toHaveBeenCalledWith('reference', { config: mockConfig, filter: undefined });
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
      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_APPROVE('all', 'all themes'));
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

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('badge, avatar', 'all themes'));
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

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', mockTheme));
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

      expect(console.log).toHaveBeenCalledWith(logs.RUNNING_TESTS('all', 'all themes'));
      expect(backstop).toHaveBeenCalledWith('test', { config: mockConfig, filter: mockFilter });
      expect(console.log).toHaveBeenCalledWith(success.TESTS_COMPLETED);
    });
  });

  test('should call process.exit(1) with error message', async () => {
    // no cli args
    parseArgs.mockReturnValue();

    await runBackstop();
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(console.error).toHaveBeenCalledWith(
      `❌ Error during running backstop tests: TypeError: Cannot destructure property 'values' of 'response' as it is undefined.`
    );
  });
});
