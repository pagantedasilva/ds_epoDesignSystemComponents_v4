import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { render, cleanup, screen } from '@testing-library/react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { DrupalWrapper } from '../';

describe('DrupalWrapper component', () => {
  const DrupalWrapperWithThemeDefault = wrappedWithTheme(
    <DrupalWrapper active="about">
      <style>
        {`body {
					padding: 0 !important
				}`}
      </style>
      <p>Children</p>
    </DrupalWrapper>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DrupalWrapperWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<DrupalWrapperWithThemeDefault />);
    expect(getByTestId('epo-drupal-wrapper')).toMatchSnapshot();
  });
});
