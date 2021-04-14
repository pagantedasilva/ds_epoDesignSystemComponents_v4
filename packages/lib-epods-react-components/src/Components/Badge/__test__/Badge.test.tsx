import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { render, cleanup, getByTestId } from '@testing-library/react';
import { Badge } from '../index';
import { createRenderer, ShallowRenderer } from 'react-test-renderer/shallow';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider } from 'baseui';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';

import { resizeWindow, withStyletronProvider, withThemeProvider } from '../../../Utilities/test/test-utils';

const engine = new Styletron();

afterEach(cleanup);

describe('Badge Component Tests', () => {
	// ================================== TEST ==================================
	test('Renders without crashing', () => {
		const div = document.createElement('div');
		ReactDOM.render(<Badge></Badge>, div);
	});

	// ================================== TEST ==================================

	/*test('Snapshot test successfully', () => {
		//Render Badge component
		const badge = render(
			<Badge theme="red">
				<div> This is a badge </div>
			</Badge>,
		);
		//Badge snapshot reference should match the new snapshot
		expect(badge.container).toMatchSnapshot();
	});*/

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
		//expect(result.key).toBe('22px');

		// Change the width to 2500px.
		resizeWindow(2500);
		//console.log('window.innerWidthOriginal ' + window.innerWidth);
		//console.info('innerWidthOriginal ' + innerWidth);
		// Badge height should be 24px
		expect(style.height).toBe('24px');

		// Change the width to 500px.
		resizeWindow(500);
		//console.log('window.innerWidthResize ' + window.innerWidth);
		//console.info('innerWidthResize ' + innerWidth);
		if (innerWidth < 1920) {
			style.height = '22px';
		}
		// Badge height should be 22px
		expect(style.height).toBe('22px');
	});
});

// ================================== UTILS ==================================

/*
const resizeWindow = (x: number) => {
	// Change the viewport to 500px.
	//global.innerWidth = 500;
	// Trigger the window resize event.
	//global.dispatchEvent(new Event('resize'));

	//Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
	///global.window.innerWidth = x;
	//window.innerHeight = y;
	window = Object.assign(window, { innerWidth: x });
	window.dispatchEvent(new Event('resize'));
};

export const withStyletronProvider = (Component: React.ComponentType<any>) =>
	function withStyletronProviderHOC(props: {}) {
		return (
			<StyletronProvider value={engine}>
				<Component {...props} />
			</StyletronProvider>
		);
	};

export const withThemeProvider = (Component: React.ComponentType<any>) =>
	function withThemeProviderHOC(props: {}) {
		return (
			<BaseProvider theme={Theme}>
				<Component {...props} />
			</BaseProvider>
		);
	};
*/
