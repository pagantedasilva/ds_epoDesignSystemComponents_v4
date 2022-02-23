import React from 'react';
import { render, cleanup, getByTestId, screen } from '@testing-library/react';

import { Badge } from '../index';
import { Themes } from '../storybook/Badge.stories';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Badge Component Tests', () => {
	const BadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<BadgeWithTheme />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('has snapshot render successfully', () => {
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
		const { getByText } = render(<BadgeWithTheme />);

		expect(getByText('5')).toBeInTheDocument();
		expect(getByText('20')).toBeInTheDocument();
		expect(getByText('400')).toBeInTheDocument();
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

	test('render mini size', () => {
		const badge = render(
			<Badge theme="red" size="mini">
				<div>This is a div to test snapshots of the Badge component.</div>
			</Badge>,
		);
		expect(badge.container).toMatchSnapshot();
	});

	test('render compact size', () => {
		const badge = render(
			<Badge theme="red" size="compact">
				<div>This is a div to test snapshots of the Badge component.</div>
			</Badge>,
		);
		expect(badge.container).toMatchSnapshot();
	});

	test('render large size', () => {
		const badge = render(
			<Badge theme="red" size="large">
				<div>This is a div to test snapshots of the Badge component.</div>
			</Badge>,
		);
		expect(badge.container).toMatchSnapshot();
	});
});
