import { cleanup, getByTestId, render } from '@testing-library/react';
import React from 'react';

import { CorporateBadge, CorporateBadgeProps } from '../../CorporateBadge/index';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('CorporateBadge Component Tests', () => {
  const Themes = ({ ...args }: CorporateBadgeProps) => {
    const themes: Array<'light' | 'dark' | 'info' | 'warning' | 'error' | 'success' | undefined> = [
      'light', 'dark', 'info', 'warning', 'error', 'success', undefined
    ];
    
    const childrenArray = [<>1</>, <></>];

    return (
      <>
        <div className="d-flex flex-wrap">
          {childrenArray.map((children) => 
            themes.map((theme) => (
              <div key={`${theme}-${children}`}>
                <p className="mt-s mb-s">{theme}</p>
                <CorporateBadge className="mr-l mb-m" theme={theme} {...args}>
                  {children}
                </CorporateBadge>
              </div>
            ))
          )}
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
    const corporateBadge = render(<CorporateBadge theme="light">1</CorporateBadge>);
    expect(corporateBadge.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const corporateBadge = render(<CorporateBadge>1</CorporateBadge>);
    expect(corporateBadge.getByText('1').textContent).toBe('1');
  });

  test('is rendered with themes', () => {
    const corporateBadge = render(<CorporateBadgeWithTheme />);
    expect(corporateBadge.container).toMatchSnapshot();
    expect(corporateBadge.getAllByText('1').length).toBe(7); // One for each theme

    const spans = corporateBadge.container.querySelectorAll('span[borderradius="4px"][data-epo="epo-badge-30x"]');
    expect(spans.length).toBe(14);

    const whiteSpans = corporateBadge.container.querySelectorAll(
      'span[borderradius="4px"][data-epo="epo-badge-30x"][textcolor="var(--epods--color-corporate-neutral-white)"]'
    );
    //expect(whiteSpans.length).toBe(12);

    const greySpans = corporateBadge.container.querySelectorAll(
      'span[borderradius="4px"][data-epo="epo-badge-30x"][textcolor="var(--epods--color-corporate-cool-grey-15)"]'
    );
    //expect(greySpans.length).toBe(2);
  });
});
