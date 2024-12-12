import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Breadcrumbs } from '../index';
import { BreadcrumbsProps } from '../types';

describe('Breadcrumbs Component Tests', () => {
  const BreadcrumbsExample = ({ ...args }: BreadcrumbsProps) => {
    const items = [
      { href: '#', label: 'Home' },
      { href: '#', label: 'Services' },
      { href: '#', label: 'Technologies' },
      { href: '#', label: 'Prices' },
      { href: '#', label: 'Offers' },
      { label: 'Current' },
    ];

    return <Breadcrumbs data-testid="epo-breadcrumbs" items={items} {...args} />;
  };

  const BreadcrumbsWithTheme = wrappedWithTheme(<BreadcrumbsExample />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<BreadcrumbsWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const { container } = render(<Breadcrumbs items={[{ href: '#', label: 'Home' }, { label: 'Current' }]} />);
    expect(container).toMatchSnapshot();
  });

  test('it renders the correct items', () => {
    const { getByText } = render(<Breadcrumbs items={[{ href: '#', label: 'Home' }, { label: 'Current' }]} />);
    expect(getByText('Home').textContent).toBe('Home');
    expect(getByText('Current').textContent).toBe('Current');
  });
});
