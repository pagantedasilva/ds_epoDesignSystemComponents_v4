import { render, cleanup } from '@testing-library/react';
import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { navigation } from '../storybook/navigation';
import { WebAppsNavigation } from '..';
import { axe, toHaveNoViolations } from 'jest-axe';

describe('WebAppsNavigation component', () => {
  const WebAppsNavigationWithTheme = wrappedWithTheme(
    <WebAppsNavigation isMenuOpenOrExpanded={true} toggleMenu={jest.fn()} navigation={navigation} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<WebAppsNavigationWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(
      <WebAppsNavigation
        isMenuOpenOrExpanded={true}
        toggleMenu={jest.fn()}
        navigation={navigation}
        data-testid="epo-webappsnavigation-test"
      />
    );

    expect(getByTestId('epo-webappsnavigation-test')).toMatchSnapshot();
  });
});
