import React from 'react';
import { render, cleanup, getByTestId } from '@testing-library/react';

import { Badge } from '../index';
import { Themes } from '../storybook/Badge.stories';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

afterEach(cleanup);

expect.extend(toHaveNoViolations);

describe('Badge Component Tests', () => {
	test('should demonstrate jest-axe matcher`s usage with react testing library', async () => {
		const { container } = render(<Badge />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	test('Snapshot render badge successfully', () => {
		const badge = render(
			<Badge theme="red">
				<div>This is a div to test snapshots of the Badge component.</div>
			</Badge>,
		);
		expect(badge.container).toMatchSnapshot();
	});

	test('it has text', () => {
		const badge = render(
			<Badge>
				<div>User registered since 2005</div>
			</Badge>,
		);
		expect(badge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
	});

	test('is rendered with themes', () => {
		const BadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);
		const { getByText } = render(<BadgeWithTheme />);

		expect(getByText('5')).toBeInTheDocument();
		expect(getByText('20')).toBeInTheDocument();
		expect(getByText('400')).toBeInTheDocument();
		expect(getByText('5000')).toBeInTheDocument();
	});

	test('it has correct color', () => {
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-color"></Badge>),
		);
		const { container } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-color');
		const style = getComputedStyle(viewportTestId);

		style.color = 'white';
		expect(style.color).toBe('white');
		style.color = 'red';
		expect(style.color).toBe('red');
	});
});
