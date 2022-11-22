import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import userEvent from "@testing-library/user-event";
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

	const mockTypeSearchBar = jest.fn();
	const mockClickEpoLogo = jest.fn();
	const mockClickProductName = jest.fn();
	const mockClickAvatar = jest.fn();
	const mockClickGlobalMenu = jest.fn();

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
		<div id="theme-switcher-control" className="light">
			<Header data-testId="epo-header-test"
				backgroundColor="var(--epods--color-bg)"
				zIndex={101}
				epoLogo
				onClickEpoLogo={() => mockClickEpoLogo('EPO logo click test')}
				neutralLogo={
					<a href="https://www.epo.org" title="Go to EPO Homepage" aria-label="Go to EPO Homepage"
						data-testid="epo-logo-anchor">
						<img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
					</a>
				}
				productName="EPO Header-next Test"
				onClickProductName={() => mockClickProductName('test click product name')}
				hamburgerMenu
				languageSelector
				settings searchButton
				globalNavigation search
				onSearchType={() => mockTypeSearchBar()}
				connectivityStatus help
				voiceCommand secondWindow
				themeSwitch
				username="John Doe"
				onClickAvatar={() => mockClickAvatar('avatar test click')}
				keyboardShortcut
			/></div>);

	test('epo logo test', () => {
		const DPComponentDefault = wrappedWithTheme(
			<div style={{ margin: 0 }}>
				<EPOLogo
					id="header-basic"
					logo={'./EPO-logo.gif'}
					appName="This is a title"
					globalMenu
					onClickGlobalMenu={() => mockClickGlobalMenu('global menu test click')}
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

	test('has all props', () => {
		const { container } = render(<HeaderNextDefault />);
		expect(container.querySelector("button[aria-label='open/close menu']")).toBeInTheDocument();
		expect(container.querySelectorAll('img').length).toEqual(3); //EPO logo, placeholder, avatar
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
		expect(container.querySelector("header")).toHaveStyle("background-color: var(--epods--color-bg)");
		expect(screen.getByText('JD')).toBeInTheDocument();
	});

	test('menu tooltip is rendered on hover', async () => {
		const { container } = render(<HeaderNextDefault />);
		expect(container.querySelector('button[id="bui1__anchor"]')).toBeInTheDocument();

		const button = container.querySelector('button[id="bui1__anchor"]')
		if (button) {
			fireEvent.mouseOver(button)
		}
		await new Promise((r) => setTimeout(r, 500));

		screen.getByText("menu");
	});

	test('global search tooltip is rendered on hover', async () => {
		const { container } = render(<HeaderNextDefault />);
		expect(container.querySelector('button[id="bui2__anchor"]')).toBeInTheDocument();

		const button = container.querySelector('button[id="bui2__anchor"]')
		if (button) {
			fireEvent.mouseOver(button)
		}
		await new Promise((r) => setTimeout(r, 500));

		screen.getByText("open/close global search");
	});

	test('should open global navigation drawer when button clicked', () => {
		const { container } = render(<HeaderNextDefault />);
		const button = container.querySelector('button[aria-label="global navigation"]')
		if (button) {
			userEvent.click(button)
		}
		expect(container.querySelector('.icon-close')).toBeInTheDocument();
	});

	test('EPO logo has link to homepage', () => {
		render(<HeaderNextDefault />);
		const logoAnchorElement: HTMLAnchorElement = screen.getByTestId('epo-logo-anchor');
		expect(logoAnchorElement).toBeDefined();
		expect(logoAnchorElement).toHaveAttribute('href', 'https://www.epo.org');
	});

	test('click on EPO logo should trigger its function', () => {
		render(<HeaderNextDefault />);
		const epoLogo: HTMLElement = screen.getByAltText('Logo of the European Patent Office');
		expect(epoLogo).toBeDefined();
		userEvent.click(epoLogo);
		expect(mockClickEpoLogo).toHaveBeenCalledWith('EPO logo click test');
	});

	test('click on product name should trigger its function', () => {
		render(<HeaderNextDefault />);
		const productName: HTMLElement = screen.getByText('EPO Header-next Test');
		expect(productName).toBeDefined();
		userEvent.click(productName);
		expect(mockClickProductName).toHaveBeenCalledWith('test click product name');
	});

	//FIXME
	xtest('onKeyDown on search bar should trigger its function', () => {
		render(<HeaderNextDefault />);
		const searchBar: HTMLElement = screen.getByLabelText('search text');
		expect(searchBar).toBeDefined();
		userEvent.keyboard(''); //keyboard WHERE?!
		expect(mockTypeSearchBar).toHaveBeenCalled();
	});

	test('should switch light theme to dark theme', () => {
		const { container } = render(<HeaderNextDefault />);
		const themeSwitch: HTMLElement = screen.getByLabelText('switch to dark/light theme');
		expect(container.querySelector('div [id="theme-switcher-control"]')).toHaveClass('light');
		userEvent.click(themeSwitch);
		expect(container.querySelector('div [id="theme-switcher-control"]')).toHaveClass('dark');
	});

	test('click on avatar should trigger its function', () => {
		render(<HeaderNextDefault />);
		const avatar: HTMLElement = screen.getByLabelText('John Doe');
		expect(avatar).toBeDefined();
		userEvent.click(avatar);
		expect(mockClickAvatar).toHaveBeenCalledWith('avatar test click');
	});

});
