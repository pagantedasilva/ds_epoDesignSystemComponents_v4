import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Breadcrumbs } from '../index';
import { BreadcrumbsProps } from '../types';

jest.mock('../utils', () => {
  return {
    __esModule: true,
    truncateLastCrumb: jest.fn((label) => label),
    calculateExistingLastCrumbMaxWidth: jest.fn(() => 100),
    createBreadcrumbObserver: jest.fn(() => ({
      observe: jest.fn(),
      disconnect: jest.fn(),
    })),
  };
});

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
    const { container, findByText } = render(<BreadcrumbsWithTheme />);
    await findByText('Current');
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', async () => {
    const { container, findByText } = render(
      <Breadcrumbs items={[{ href: '#', label: 'Home' }, { label: 'Current' }]} />
    );
    await findByText('Current');
    expect(container).toMatchSnapshot();
  });

  test('it renders the correct items', async () => {
    const { getByText, findByText } = render(
      <Breadcrumbs items={[{ href: '#', label: 'Home' }, { label: 'Current' }]} />
    );
    await findByText('Current');
    expect(getByText('Home').textContent).toBe('Home');
    expect(getByText('Current').textContent).toBe('Current');
  });

  test('it truncates long text', async () => {
    const { getByText, findByText } = render(
      <Breadcrumbs
        items={[
          {
            href: 'javascript:void(0)',
            label: 'Home',
            home: true,
          },
          {
            href: 'javascript:void(0)',
            label: 'Searching for patents',
          },
          {
            href: 'javascript:void(0)',
            label: 'This is a very long text that should be truncated because it is longer than 150px',
          },
          {
            href: 'javascript:void(0)',
            label: 'Bibliographic coverage in Espacer',
          },
        ]}
      />
    );

    await findByText('Bibliographic coverage in Espacer');

    const truncatedElement = getByText(
      'This is a very long text that should be truncated because it is longer than 150px'
    );

    expect(truncatedElement).toBeInTheDocument();
    expect(truncatedElement.textContent).toBe(
      'This is a very long text that should be truncated because it is longer than 150px'
    );
    const { width } = truncatedElement.getBoundingClientRect();

    expect(width).toBeLessThanOrEqual(150);
  });
});
