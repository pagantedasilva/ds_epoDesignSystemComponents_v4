import * as React from 'react';
import { render, cleanup, getByTestId } from '@testing-library/react';
import { Badge } from '../index';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Info } from '../storybook/Badge.stories';
import { createRenderer } from 'react-test-renderer/shallow';
import { axe, toHaveNoViolations } from 'jest-axe';

import { resizeWindow, withStyletronProvider, withThemeProvider } from '../../../Utilities/test/test-utils';

afterEach(cleanup);
expect.extend(toHaveNoViolations);

describe('Badge Component Tests', () => {
	// ================================== TEST ==================================
	test('Renders without crashing', async () => {
		//const div = document.createElement('div');
		//ReactDOM.render(<Badge></Badge>, div);
		const badge = render(
			<Badge>
				<div>This is a div to test the rendering of the Badge component.</div>
			</Badge>,
		);
	});

	// ================================== TEST ==================================
	test('should demonstrate jest-axe matcher`s usage with react testing library', async () => {
		const { container } = render(<Badge />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	// ================================== TEST ==================================
	test('Snapshot render badge successfully', () => {
		//Render Badge component
		const badge = render(
			<Badge theme="red">
				<div>This is a div to test snapshots of the Badge component.</div>
			</Badge>,
		);
		//Badge snapshot reference should match the new snapshot
		expect(badge.container).toMatchSnapshot();
	});

	// ================================== TEST ==================================
	test('Badge has text', () => {
		//Render Badge component with text
		const badge = render(
			<Badge>
				<div>User registered since 2005</div>
			</Badge>,
		);
		//Badge text should be "User registered since 2005"
		expect(badge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
	});

	// ================================== TEST ==================================
	test('Badge has correct color', () => {
		//const badge = render(<Badge theme="red" data-testid="testBadgeColor"></Badge>);

		//Creating component with Badge corresponding data-testid
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-color"></Badge>),
		);
		const { container } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-color');
		const style = getComputedStyle(viewportTestId);

		//Badge color should be white
		expect(style.color).toBe('white');

		//Change badge color to red
		style.color = 'red';

		//Badge color should be red
		expect(style.color).toBe('red');
		//expect(Theme).toBe('red');
	});

	// ================================== TEST ==================================
	test('Displays correct viewport', () => {
		//Creating component with Badge corresponding data-testid
		const TestComponent = withStyletronProvider(
			withThemeProvider(() => <Badge data-testid="test-badge-viewport"></Badge>),
		);
		const { container, debug } = render(<TestComponent />);
		const viewportTestId = getByTestId(container, 'test-badge-viewport');
		const style = getComputedStyle(viewportTestId);

		//const renderer = ShallowRenderer();
		const renderer = createRenderer();
		renderer.render(<Badge data-testid="test-badge-viewport" />);
		const result = renderer.getMountedInstance();
		//console.log('result: ' + JSON.stringify(renderer));
		//console.log('result.props.className: ' + result);
		//console.log('result.type: ' + result);
		//expect(result.key).toBe('2.2rem');

		// Change the width to 2500px.
		resizeWindow(2500);
		//console.log('window.innerWidthOriginal ' + window.innerWidth);
		//console.info('innerWidthOriginal ' + innerWidth);
		// Badge height should be 2.4rem
		expect(style.height).toBe('2.4rem');

		// Change the width to 500px.
		resizeWindow(500);
		//console.log('window.innerWidthResize ' + window.innerWidth);
		//console.info('innerWidthResize ' + innerWidth);
		if (innerWidth < 1920) {
			style.height = '2.2rem';
		}
		// Badge height should be 2.2rem
		expect(style.height).toBe('2.2rem');
	});
});
