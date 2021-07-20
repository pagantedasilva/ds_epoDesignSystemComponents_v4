import React from 'react';
import { render } from '@testing-library/react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import { Skeleton } from '../';

describe('skeleton component', () => {
	test('is rendered', () => {
		const SkeletonWithTheme = wrappedWithTheme(<Skeleton data-testid="epo-skeleton"></Skeleton>);

		const { container } = render(<SkeletonWithTheme />);

		expect(container.querySelector('[testid="loader"]')).toBeInTheDocument();
	});

	test('is rendered with 3 rows', () => {
		const SkeletonWithTheme = wrappedWithTheme(<Skeleton rows={3}></Skeleton>);

		const { container } = render(<SkeletonWithTheme />);

		expect(container.querySelector('[testid="loader"]')?.children.length).toBe(3);
	});
});
