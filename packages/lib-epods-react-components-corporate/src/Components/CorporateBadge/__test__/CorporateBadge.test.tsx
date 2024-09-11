import { cleanup, getByTestId, render } from '@testing-library/react';
import React from 'react';

import { CorporateBadge, CorporateBadgeProps } from '../../CorporateBadge/index';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('CorporateBadge Component Tests', () => {
  const Themes = ({
    children = (
      <>
        <b>Badge -</b>&nbsp;<span style={{ fontFamily: 'var(--epods--font-base)' }}>123</span>
      </>
    ),
    ...args
  }: CorporateBadgeProps) => {
    const themes: Array<'light' | 'dark' | 'info' | 'warning' | 'error' | 'success' | undefined> = ['light', 'dark', 'info', 'warning', 'error', 'success' , undefined];
    return (
      <>
        <div className="d-flex flex-wrap">
          {themes.map((theme) => (
            <div key={theme}>
              <p className="mt-s mb-s">{theme}</p>
              <CorporateBadge className="mr-l mb-m" theme={theme} {...args}>
                {children}
              </CorporateBadge>
            </div>
          ))}
        </div>
      </>
    );
  };
  const CorporateBadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CorporateBadgeWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const corporateBadge = render(
      <CorporateBadge theme="light">
        <div>This is a div to test snapshots of the Badge component.</div>
      </CorporateBadge>
    );
    expect(corporateBadge.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const corporateBadge = render(
      <CorporateBadge>
        <div>User registered since 2005</div>
      </CorporateBadge>
    );
    expect(corporateBadge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
  });

  test('is rendered with themes', () => {
    const corporateBadge = render(<CorporateBadgeWithTheme />);
    expect(corporateBadge.getAllByText('Badge -').length).toBe(7); // One for each theme
  });
});
