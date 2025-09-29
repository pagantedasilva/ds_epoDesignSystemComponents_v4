import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { Badge } from '../../Badge/index';
import { BadgeThemeType, CorporateBadgeProps } from '../types';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Badge Component Tests', () => {
  const Themes = ({ ...args }: CorporateBadgeProps) => {
    const themes: Array<BadgeThemeType | undefined> = ['white', 'grey', 'blue', 'yellow', 'red', 'green', undefined];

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
    const badge = render(<Badge theme="blue">1</Badge>);
    expect(badge.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const badge = render(<Badge>1</Badge>);
    expect(badge.getByText('1').textContent).toBe('1');
  });

  test('renders with all theme props', () => {
    const themes: Array<'white' | 'grey' | 'blue' | 'yellow' | 'red' | 'green'> = [
      'white',
      'grey',
      'blue',
      'yellow',
      'red',
      'green',
    ];
    const { getAllByText } = render(
      <>
        {themes.map((theme) => (
          <Badge key={theme} theme={theme}>
            theme
          </Badge>
        ))}
      </>
    );
    expect(getAllByText('theme')).toHaveLength(themes.length);
  });

  test('renders with custom className', () => {
    const { container } = render(<Badge className="custom-class">A</Badge>);
    expect(container.querySelector('.custom-class')).toBeTruthy();
  });

  test('renders with empty children', () => {
    const { container } = render(<Badge></Badge>);
    expect(container).toBeTruthy();
  });

  test('applies data-epo attribute', () => {
    const { container } = render(<Badge>1</Badge>);
    const badge = container.querySelector('[data-epo="epo-badge-40x"]');
    expect(badge).toBeTruthy();
  });
});
