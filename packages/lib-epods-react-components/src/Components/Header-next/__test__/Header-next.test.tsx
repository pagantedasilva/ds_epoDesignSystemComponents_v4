import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { EPOLogo } from '../EPOLogo';
import { Header } from '../index';

// https://stackoverflow.com/questions/56457935/typescript-error-property-x-does-not-exist-on-type-window
declare global {
	interface Window {
		ResizeObserver: any;
	}
}
describe('Header-next component', () => {
	// https://github.com/maslianok/react-resize-detector#testing-with-enzyme-and-jest
	const { ResizeObserver } = window;
	beforeEach(() => {
		//@ts-ignore
		delete window.ResizeObserver;
		window.ResizeObserver = jest.fn().mockImplementation(() => ({
			observe: jest.fn(),
			unobserve: jest.fn(),
			disconnect: jest.fn(),
		}));
	});

	afterEach(() => {
		window.ResizeObserver = ResizeObserver;
		jest.restoreAllMocks();

		cleanup();
	});
	expect.extend(toHaveNoViolations);

	const HeaderNextDefault = wrappedWithTheme(
		<Header data-testId="epo-header-test"
			backgroundColor="var(--epods--color-bg)"
			zIndex={101}
			epoLogo
			neutralLogo={
				<a href="https://www.epo.org" title="Go to EPO Homepage" aria-label="Go to EPO Homepage">
					<img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
				</a>
			}
			productName="EPO Header-next Test"
			hamburgerMenu
			languageSelector
			settings searchButton
			globalNavigation search
			connectivityStatus help
			voiceCommand secondWindow
			themeSwitch keyboardShortcut
		/>);

	test('epo logo test', () => {
		const DPComponentDefault = wrappedWithTheme(
			<div style={{ margin: 0 }}>
				<EPOLogo
					id="header-basic"
					logo={'./EPO-logo.gif'}
					appName="This is a title"
					globalMenu
					onClickGlobalMenu={() => { }}
					leftSide={<div></div>}
					rightSide={<div></div>}
					backgroundColor="white"
					zIndex={100}
				/>
			</div>,
		);
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('img')).toBeInTheDocument();
	});

	test('has no a11y errors', async () => {
		const { container } = render(<HeaderNextDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<HeaderNextDefault />);
		expect(getByTestId('epo-header-test')).toMatchSnapshot();
	});

	// tooltips for backstop?

	test('has all props', () => {
		const { container } = render(<HeaderNextDefault />);
		expect(container.querySelector("button[aria-label='open/close menu']")).toBeInTheDocument();
		expect(container.querySelectorAll('img').length).toEqual(2);
		expect(screen.getByText('EPO Header-next Test')).toBeInTheDocument();
		expect(screen.getByRole('search')).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='open/close global search']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='connectivity status: whatstatus']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='switch language']")).toBeInTheDocument();
		expect(screen.getByText('En')).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='start/stop voice command']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='switch to dark/light theme']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='second window']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='keyboard shortcut']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='settings']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='help']")).toBeInTheDocument();
		expect(container.querySelector("button[aria-label='global navigation']")).toBeInTheDocument();
		expect(container.querySelector("header")).toHaveStyle("background-color: var(--epods--color-bg)")
	});

	//expect(container.getElementsByClassName('epo-paginator-30x')[0]).toBeInTheDocument();
	//expect(screen.getByText('Tag 4')).toBeInTheDocument();
	//expect(screen.getByTestId('epo-header-test').getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeInTheDocument();
	//expect(container.querySelector("div[aria-label='Zavatar'][name='Zavatar']")).toBeInTheDocument();
	//expect(baseComponent).toHaveStyle("width: " + expectedAttr.width)  from Avatar
});
