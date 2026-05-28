import '@testing-library/jest-dom';

/**
 * Prevent log pollution
 * https://github.com/jsdom/jsdom/issues/2177
 */
const originalConsoleError = console.error;

const jsDomCssError = 'Error: Could not parse CSS stylesheet';
const reactDOMPropWarning = 'React does not recognize the';
const invalidAttributeName = 'Warning: Invalid attribute name';

console.error = (...params) => {
  const omitErrors = [jsDomCssError, reactDOMPropWarning, invalidAttributeName].some((error) =>
    params.some((p) => typeof p === 'string' && p.includes(error))
  );

  if (!omitErrors) {
    originalConsoleError(...params);
  }
};
