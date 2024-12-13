import { render, cleanup } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { NavigationItem } from '../../NavigationItem';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('NavigationItem component', () => {
  const NavigationItemWithTheme = wrappedWithTheme(<NavigationItem>test</NavigationItem>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<NavigationItemWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<NavigationItem data-testid="epo-navigationitem-test">test</NavigationItem>);

    expect(getByTestId('epo-navigationitem-test')).toMatchSnapshot();
  });
});
