import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Skeleton } from '../';

describe('Skeleton component', () => {
  const SkeletonWithThemeDefault = wrappedWithTheme(<Skeleton data-testid="epo-skeleton"></Skeleton>);

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SkeletonWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<SkeletonWithThemeDefault />);
    expect(container.querySelector('[testid="loader"]')).toBeInTheDocument();
  });

  test('is rendered with 3 rows', () => {
    const SkeletonWithTheme = wrappedWithTheme(<Skeleton rows={3}></Skeleton>);

    const { container } = render(<SkeletonWithTheme />);
    expect(container.querySelector('[testid="loader"]')?.children.length).toBe(3);
  });
});
