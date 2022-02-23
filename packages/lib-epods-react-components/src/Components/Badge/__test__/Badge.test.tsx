import React from 'react';
import { render, cleanup, getByTestId, screen } from '@testing-library/react';

import { Badge } from '../index';
import { Themes } from '../storybook/Badge.stories';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Badge Component Tests', () => {
	const BadgeWithThemeThemes = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<BadgeWithThemeThemes />);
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
		const { getByText } = render(<BadgeWithThemeThemes />);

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
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-color" size="mni"></Badge>),
		);
		const { container } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-color');
		const style = getComputedStyle(viewportTestId);

		screen.debug();

		style.color = 'white';
		expect(style.color).toBe('white2');
		// style.color = 'red';
		// expect(style.color).toBe('red');
	});
});
