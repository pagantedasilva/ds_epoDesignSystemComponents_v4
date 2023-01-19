/* eslint-disable no-script-url */
import React from 'react';
import { render, screen, cleanup, waitFor, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Sidebar, SidebarItem, SidebarGroup } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import userEvent from '@testing-library/user-event';

describe('Sidebar with no children', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
	
	//when there are no items, there should be an error
	const SidebarNoItems = wrappedWithTheme(
		<Sidebar data-testid="epo-sidebar" data-testId="sidebarNoItems">
		</Sidebar>,
	);
	test('should throw an error when no children or bottomGroup are passed', () => {
		expect(function(){ render(<SidebarNoItems />) }).toThrow(Error);
		// OR expect().toThrow('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	});
});

describe('Sidebar component with default settings', () => {	
	const SidebarWithThemeDefault = wrappedWithTheme(
		<div>
			<div>
				<Sidebar data-testid="epo-sidebar">
					<SidebarGroup aria-label="Actions">
						<SidebarItem icon="account_balance" href="javascript:void(0)" as="button" data-testid="button-item">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" data-testid="alink-item">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={'p-m'}>
				<p>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
					et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</p>
			</div>
		</div>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<SidebarWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();
		expect(screen.getByLabelText('collapse')).toBeInTheDocument();
		// QA Needs Review: this is to test if the collapse button is placed at the bottom of the display, but not working
		//expect(container.querySelector('div div div button[aria-label="collapse"]')).toHaveStyle('margin-top: auto');
	});

	test('is rendered with base icons', async () => {
		render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();

		expect(screen.getByTestId('epo-sidebar').getElementsByClassName('icon-account_balance')).toBeInTheDocument();
		expect(screen.getByTestId('epo-sidebar').getElementsByClassName('icon-expand_area')).toBeInTheDocument();
		userEvent.click(screen.getByText('Expand'));
		await waitFor(()=>expect(screen.getByTestId('epo-sidebar').getElementsByClassName('icon-collapse_area')).toBeInTheDocument())
	});

	// test first item has button tag and others have a(link)
	test('should render first item as button and the rest as a(link)', () => {
		const { container } = render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(container.querySelector('button[data-testid="button-item"]')).toBeInTheDocument();
		//expect(container.querySelector('a[data-testid="alink-item"]')).toBeInTheDocument();
		expect(container.querySelectorAll('a').length).toEqual(3); // count a links 
	});
});

describe('Sidebar with style variations', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const SidebarOverlay = wrappedWithTheme(
		<div>
			<div>
				<Sidebar data-testid="epo-sidebar" asOverlay>
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)" as="button" data-testid="button-item">
								Button item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)" data-testid="alink-item">
								Link item
							</SidebarItem>
						</SidebarGroup>
				</Sidebar>
			</div>
			<div className={'p-m'}>
				<p>
				Paragraph text.
				</p>
			</div>
		</div>,
	);
	test('with sidebar overlay', () => {
		const { container } = render(<SidebarOverlay />);

		expect(screen.getByText('Button item')).toBeInTheDocument();
		expect(screen.getByText('Link item')).toBeInTheDocument();
		expect(screen.getByTestId('epo-sidebar').getElementsByClassName('icon-expand_area')).toBeInTheDocument();
		// QA to test if it is actually overlay, div['data-epo="epo-sidebar-30x'].firstChild must have width=380px when sidebar expanded
		// try to see if there is a child with some class that you can catch and then go with .parentElement all the way, idk
	});

	const SidebarBottomGroup = wrappedWithTheme(
		<div>
			<div>
				<Sidebar data-testid="epo-sidebar" bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)" as="button" data-testid="button-item">
								Button item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)" data-testid="alink-item">
								Link item
							</SidebarItem>
						</SidebarGroup>
						} >
				</Sidebar>
			</div>
			<div className={'p-m'}>
				<p>
				Paragraph text.
				</p>
			</div>
		</div>,
	);
	test('with sidebar items on bottomGroup', () => {
		render(<SidebarBottomGroup />);

		expect(screen.getByText('Button item')).toBeInTheDocument();
		expect(screen.getByText('Link item')).toBeInTheDocument();
		expect(screen.getByTestId('epo-sidebar').getElementsByClassName('icon-expand_area')).toBeInTheDocument();
		expect(screen.getByLabelText('Actions').parentElement).toHaveStyle('margin-top: auto'); //to verify that it is actually at the bottom
	});
	
// });

// describe('Sidebar with prop variations', () => {
// 	afterEach(cleanup);
// 	expect.extend(toHaveNoViolations);
// 	//w defaultIsCollapsed prop
// 	const SidebarDefaultIsCollapsed = wrappedWithTheme(
// 		<div>
// 			<div>
// 				<Sidebar data-testid="epo-sidebar" defaultIsCollapsed>
// 					<SidebarGroup aria-label="Actions">
// 						<SidebarItem icon="account_balance" href="javascript:void(0)" as="button" data-testid="button-item">
// 							Menu item
// 						</SidebarItem>
// 						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
// 							Medium menu item
// 						</SidebarItem>
// 						<SidebarItem icon="account_balance" href="javascript:void(0)" data-testid="alink-item">
// 							This is a long menu item
// 						</SidebarItem>
// 						<SidebarItem icon="account_balance" href="javascript:void(0)">
// 							This is a very very long menu item, This is a very very long menu item
// 						</SidebarItem>
// 					</SidebarGroup>
// 				</Sidebar>
// 			</div>
// 			<div className={'p-m'}>
// 				<p>
// 				Paragraph text.
// 				</p>
// 			</div>
// 		</div>,
// 	);

	xtest('with defaultIsCollapsed, should only show item labels when click expand', () => {
		const { container } = render(<SidebarDefaultIsCollapsed />);

		expect(screen.getByText('Menu item')).not.toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).not.toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).not.toBeInTheDocument();
		expect(screen.getByText('This is a very very long menu item, This is a very very long menu item')).not.toBeInTheDocument();
		expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
		userEvent.click(screen.getByText('Expand'));
		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a very very long menu item, This is a very very long menu item')).toBeInTheDocument();
	});
	
	// fixable, collapseButtonPlacement ("top","bottom"), hideCollapseButton, size("mini","compact","default","large"), event onIsCollapsedChange (mock jest.fn)

	// QA test has tooltip
	// wait/verify for the fix

	//test is collapsed and tooltip has placement right
	
});