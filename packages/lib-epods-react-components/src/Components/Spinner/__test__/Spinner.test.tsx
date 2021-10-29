import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Spinner, TestSpinner } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('spinner component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestSpinner />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="default" data-testid="epo-spinner"></Spinner>);

		render(<SpinnerWithTheme />);
	});

	test('is rendered with default theme', () => {
		const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="default" data-testid="epo-spinner"></Spinner>);

		const { getByTestId } = render(<SpinnerWithTheme />);

		expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'default');
	});

	test('is rendered with error theme', () => {
		const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="error" data-testid="epo-spinner"></Spinner>);

		const { getByTestId } = render(<SpinnerWithTheme />);

		expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'error');
	});

	test('is rendered with positive theme', () => {
		const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="positive" data-testid="epo-spinner"></Spinner>);

		const { getByTestId } = render(<SpinnerWithTheme />);

		expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'positive');
	});

	test('is rendered with warning theme', () => {
		const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="warning" data-testid="epo-spinner"></Spinner>);

		const { getByTestId } = render(<SpinnerWithTheme />);

		expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'warning');
	});
});
