const { validateComponents, validateTheme, validateScope } = require('../helpers/validators');
const themeList = ['light', 'dark'];
const componentList = ['Avatar', 'Badge', 'Button'];
const scopeList = ['neutral', 'corporate'];

describe('validators', () => {
  let originalExit;
  let originalConsoleError;

  beforeEach(() => {
    originalExit = process.exit;
    originalConsoleError = console.error;
    process.exit = jest.fn();
    console.error = jest.fn();
  });

  afterEach(() => {
    process.exit = originalExit;
    console.error = originalConsoleError;
  });

  test('should call process.exit(1) for the first unsupported component', () => {
    const invalidComponent = 'link';
    validateComponents(['button', invalidComponent], componentList);
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(console.error).toHaveBeenCalledWith(
      `❌ Component "${invalidComponent}" is not in the COMPONENT_LIST.\nAvailable components: Avatar, Badge, Button`
    );
  });

  test('should not call process.exit() for a supported components', () => {
    const validComponentList = ['button'];
    validateComponents(validComponentList, componentList);
    expect(process.exit).not.toHaveBeenCalled();
  });

  test('should call process.exit(1) for an unsupported theme', () => {
    const invalidTheme = 'not-a-theme';
    validateTheme(invalidTheme, themeList);
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(console.error).toHaveBeenCalledWith(
      `❌ Theme "${invalidTheme}" is not supported.\nAvailable themes: light OR dark`
    );
  });

  test('should not call process.exit() for a supported theme', () => {
    const validTheme = 'light';
    validateTheme(validTheme, themeList);
    expect(process.exit).not.toHaveBeenCalled();
  });

  test('should skip validation when theme is not provided', () => {
    validateTheme(undefined, themeList);
    expect(process.exit).not.toHaveBeenCalled();
  });

  test('should call process.exit(1) for an unsupported scope', () => {
    const invalidScope = 'legacy';
    validateScope(invalidScope, scopeList);
    expect(process.exit).toHaveBeenCalledWith(1);
    expect(console.error).toHaveBeenCalledWith(
      `❌ Scope "${invalidScope}" is not supported.\nAvailable scopes: neutral OR corporate`
    );
  });

  test('should not call process.exit() for a supported scope', () => {
    validateScope('corporate', scopeList);
    expect(process.exit).not.toHaveBeenCalled();
  });
});
