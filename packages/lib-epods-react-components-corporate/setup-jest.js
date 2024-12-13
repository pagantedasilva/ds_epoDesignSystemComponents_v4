import '@testing-library/jest-dom';

/**
 * Prevent log pollution
 * https://github.com/jsdom/jsdom/issues/2177
 */
const originalConsoleError = console.error;
const jsDomCssError = 'Error: Could not parse CSS stylesheet';
console.error = (...params) => {
  if (!params.find((p) => p.toString().includes(jsDomCssError))) {
    originalConsoleError(...params);
  }
};
