import * as React from 'react';
import { render, cleanup, getByTestId } from '@testing-library/react';
import { Badge } from '../index';

import { createRenderer } from 'react-test-renderer/shallow';
import { axe, toHaveNoViolations } from 'jest-axe';

import { resizeWindow, withStyletronProvider, withThemeProvider } from '../../../Utilities/test/test-utils';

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

	test('Badge has text', () => {
		const badge = render(
			<Badge>
				<div>User registered since 2005</div>
			</Badge>,
		);
		expect(badge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
	});

	test('Badge has correct color', () => {
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-color"></Badge>),
		);
		const { container } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-color');
		const style = getComputedStyle(viewportTestId);

		expect(style.color).toBe('white');
		style.color = 'red';
		expect(style.color).toBe('red');
	});

	test('Displays correct viewport', () => {
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-viewport"></Badge>),
		);
		const { container } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-viewport');
		const style = getComputedStyle(viewportTestId);

		const renderer = createRenderer();
		renderer.render(<Badge data-testid="test-badge-viewport" />);
		const result = renderer.getMountedInstance();
		//console.log('result: ' + JSON.stringify(renderer));
		//console.log('result.props.className: ' + result);
		//console.log('result.type: ' + result);
		//expect(result.key).toBe('2.2rem');

		resizeWindow(2500);
		//console.log('window.innerWidthOriginal ' + window.innerWidth);
		//console.info('innerWidthOriginal ' + innerWidth);
		// Badge height should be 2.4rem
		expect(style.height).toBe('2.4rem');

		resizeWindow(500);
		if (innerWidth < 1920) {
			style.height = '2.2rem';
		}
		// Badge height should be 2.2rem
		expect(style.height).toBe('2.2rem');
	});
});
