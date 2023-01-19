import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Aside } from '..';
import { Button } from '../../Button';

describe('Aside component with no children', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const AsideWithNoItems = wrappedWithTheme(
		<>
			<Aside data-testid='aside-test' defaultIsOpen={false} >
			</Aside>
		</>);
	test('should throw an error when no children are passed', () => {
		expect(function(){ render(<AsideWithNoItems />) }).toThrow(Error);
	});
});

describe('Aside component with prop variations', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
	
	const setIsOpen = jest.fn();

    const AsideWithNoCloseButton = wrappedWithTheme(
		<>
			<Button theme={"toggle"} onClick={() => { setIsOpen() }}>Show</Button>
			<div className={"d-flex bg-canvas overflow-hidden"} style={{height: '600px'}}>
				<div>
					<Aside
						data-testid='aside-test'
						defaultIsOpen={false}
						pinMode={{default: false}}
						containerSizes={['500px', '800px', '1200px']}
						defaultSizeIndex={-1}
					>
						<p>Aside content</p>
					</Aside>
				</div> 
				<div>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet.
						</p>
					</div>
				</div>
			</div>
		</>);
	
	test('should render with no close button', () => { 
		render(<AsideWithNoCloseButton />);
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close').length).toEqual(0);
	});

    const AsideWithDefaultIsOpenTrue = wrappedWithTheme(
		<>
			<Button theme={"toggle"} onClick={() => { setIsOpen() }}>Show</Button>
			<div className={"d-flex bg-canvas overflow-hidden"} style={{height: '600px'}}>
				<div>
					<Aside
						data-testid='aside-test'
						defaultIsOpen={true}
						closeable
						pinMode={{default: false}}
						containerSizes={['500px', '800px', '1200px']}
						defaultSizeIndex={-1}
					>
						<p>Aside content</p>
					</Aside>
				</div> 
				<div>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet.
						</p>
					</div>
				</div>
			</div>
		</>);
	
	test('should render with aside closed', () => { 
		render(<AsideWithDefaultIsOpenTrue />);
		expect(screen.queryByText('Show TOC', { selector: 'button' })).not.toBeInTheDocument();
		expect(screen.queryByText('S', { selector: 'button' })).not.toBeInTheDocument();
		expect(screen.queryByText('M', { selector: 'button' })).not.toBeInTheDocument();
		expect(screen.queryByText('L', { selector: 'button' })).not.toBeInTheDocument();
		expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close').length).toEqual(0);
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: auto');
	});
});

describe('Aside component functionality with default settings', () => {
	const setIsOpen = jest.fn();
    const closeAside = jest.fn();
    const changeSize = jest.fn();
    const pinMode = jest.fn();

    const AsideWithThemeDefault = wrappedWithTheme(
		//() => { const [css] = useStyletron();
		//return (
		<>
			<Button theme={"toggle"} onClick={() => { setIsOpen() }}>Show TOC</Button>
			<div className={"d-flex bg-canvas overflow-hidden"} style={{height: '600px'}}>
				<div>
					<Aside
						data-testid='aside-test'
						defaultIsOpen={false}
						onClose={() => closeAside()}
						pinMode={{default: false}}
						containerSizes={['500px', '800px', '1200px']}
						closeable
						onSizeChanged={() => changeSize()}
						onPinModeChanged={() => pinMode()}
						defaultSizeIndex={-1}
					>
						<p>This is a test! On this section there can be a variety of content, such as text, tables, images, videos, or whatever you can think and dream of.</p>
					</Aside>
				</div> 
				<div>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
							et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
							aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
							cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
							culpa qui officia deserunt mollit anim id est laborum.
						</p>
					</div>
				</div>
			</div>
		</>);
	// });

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<AsideWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('should render with default settings', () => {
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('Show TOC')).toBeInTheDocument();
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('This is a test', {exact: false})).toBeInTheDocument(); // exact:false is to ignore case and is like a 'contains'
		expect(screen.getByTestId('aside-test').getElementsByClassName('icon-pin')[0]).toBeInTheDocument();
		expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0]).toBeInTheDocument();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 500px');
		expect(screen.getByTestId('aside-test')).toHaveStyle('box-shadow: 16px 0px 32px rgba(69, 90, 100, 0.3)');
	});
	
	test('should change to pinned mode when pin button is clicked', async () => { 
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('This is a test', {exact: false})).toBeInTheDocument();
		const pinButton = screen.getByTestId('aside-test').getElementsByClassName('icon-pin')[0];
		expect(pinButton).toBeInTheDocument();
		userEvent.click(pinButton);
		expect(pinMode).toHaveBeenCalled();
		expect(screen.getByTestId('aside-test')).not.toHaveStyle('width: 0px');
		expect(screen.getByTestId('aside-test')).not.toHaveStyle('box-shadow: 16px 0px 32px rgba(69, 90, 100, 0.3)');
	});

	test('should close the aside when the close button is clicked', () => {
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		const closeButton = screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0];
		expect(closeButton).toBeInTheDocument();
		const asideComponent = screen.getByTestId('aside-test');
		expect(asideComponent).toHaveStyle('width: 500px');
		userEvent.click(closeButton);
		expect(closeAside).toHaveBeenCalled();
		expect(asideComponent).toHaveStyle('width: auto');
		expect(asideComponent).not.toHaveStyle('box-shadow: 16px 0px 32px rgba(69, 90, 100, 0.3)');
	});

	test('should open aside when the Show button is clicked and after it was closed', () => {
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('Show TOC', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		const closeButton = screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0];
		expect(closeButton).toBeInTheDocument();
		const asideComponent = screen.getByTestId('aside-test');
		expect(asideComponent).toHaveStyle('width: 500px');
		userEvent.click(closeButton);
		expect(closeAside).toHaveBeenCalled();
		expect(asideComponent).toHaveStyle('width: auto');
		userEvent.click(screen.getByText('Show TOC', { selector: 'button' }));
		expect(setIsOpen).toHaveBeenCalled();
	});
});

describe('Aside component with size variations', () => {
	const setIsOpen = jest.fn();
    const closeAside = jest.fn();
    const changeSize = jest.fn();
    const pinMode = jest.fn();

    const AsideWithThemeDefault = wrappedWithTheme(
		<>
			<Button theme={"toggle"} onClick={() => { setIsOpen() }}>Show TOC</Button>
			<div className={"d-flex bg-canvas overflow-hidden"} style={{height: '600px'}}>
				<div>
					<Aside
						data-testid='aside-test'
						defaultIsOpen={false}
						onClose={() => closeAside()}
						pinMode={{default: false}}
						containerSizes={['500px', '800px', '1200px']}
						closeable
						onSizeChanged={() => changeSize()}
						onPinModeChanged={() => pinMode()}
						defaultSizeIndex={-1}
					>
						<p>This is a test! On this section there can be a variety of content, such as text, tables, images, videos, or whatever you can think and dream of.</p>
					</Aside>
				</div> 
				<div>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
							et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
							aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
							cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
							culpa qui officia deserunt mollit anim id est laborum.
						</p>
					</div>
				</div>
			</div>
		</>);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
	
	test('should change to medium size when M button is clicked', async () => { 
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('This is a test', {exact: false})).toBeInTheDocument();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 500px');
		userEvent.click(screen.getByText('M', { selector: 'button' }));
		expect(changeSize).toHaveBeenCalled();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 800px');
	});
	
	test('should change to large size when L button is clicked', async () => { 
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('This is a test', {exact: false})).toBeInTheDocument();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 500px');
		userEvent.click(screen.getByText('L', { selector: 'button' }));
		expect(changeSize).toHaveBeenCalled();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 1200px');
	});
	
	test('should change to small size when S button is clicked', async () => { 
		render(<AsideWithThemeDefault />);
		expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
		expect(screen.getByText('This is a test', {exact: false})).toBeInTheDocument();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 500px');
		userEvent.click(screen.getByText('L', { selector: 'button' }));
		expect(changeSize).toHaveBeenCalled();
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 1200px');
		userEvent.click(screen.getByText('S', { selector: 'button' }));
		expect(screen.getByTestId('aside-test')).toHaveStyle('width: 500px');
		expect(changeSize).toHaveBeenCalled();
	});
});
