import { render, cleanup } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { WebAppsHeader } from '../../WebAppsHeader';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('WebAppsHeader component', () => {
  const WebAppsHeaderWithTheme = wrappedWithTheme(
    <WebAppsHeader
      menuButtonLabel="Menu"
      isMenuOpened={false}
      title="EPO WebApps"
      onMenuButtonClick={jest.fn()}
      onLogoClick={jest.fn()}
      onTitleClick={jest.fn()}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<WebAppsHeaderWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(
      <WebAppsHeader
        menuButtonLabel="Menu"
        isMenuOpened={false}
        title="EPO WebApps"
        onMenuButtonClick={jest.fn()}
        onLogoClick={jest.fn()}
        onTitleClick={jest.fn()}
        data-testid="epo-webappsheader-test"
      />
    );

    expect(getByTestId('epo-webappsheader-test')).toMatchSnapshot();
  });
});
