import { cleanup, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Spinner } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Spinner component', () => {
  const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner theme="primary" data-testid="epo-spinner"></Spinner>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SpinnerWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<SpinnerWithThemeDefault />);
    expect(getByTestId('epo-spinner')).toMatchSnapshot();
  });
});
