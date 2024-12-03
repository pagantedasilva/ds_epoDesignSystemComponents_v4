import { cleanup, getByTestId, render } from '@testing-library/react';
import React from 'react';

import { Badge, BadgeProps } from '../../Badge/index';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Badge Component Tests', () => {
  const Themes = ({ ...args }: BadgeProps) => {
    const themes: Array<'light' | 'dark' | 'info' | 'warning' | 'error' | 'success' | undefined> = [
      'light',
      'dark',
      'info',
      'warning',
      'error',
      'success',
      undefined,
    ];

    const childrenArray = [<>1</>, <></>];

    return (
      <>
        <div className="d-flex flex-wrap">
          {childrenArray.map((children) =>
            themes.map((theme) => (
              <div key={`${theme}-${children}`}>
                <p className="mt-s mb-s">{theme}</p>
                <Badge className="mr-l mb-m" theme={theme} {...args}>
                  {children}
                </Badge>
              </div>
            ))
          )}
        </div>
      </>
    );
  };
  const BadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<BadgeWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const badge = render(<Badge theme="light">1</Badge>);
    expect(badge.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const badge = render(<Badge>1</Badge>);
    expect(badge.getByText('1').textContent).toBe('1');
  });
});
