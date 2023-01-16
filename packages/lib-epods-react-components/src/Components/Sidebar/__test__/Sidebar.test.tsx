/* eslint-disable no-script-url */
import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Sidebar, SidebarItem, SidebarGroup } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Sidebar component', () => {	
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
		render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();
	});

	test('is rendered with base icons', async () => {
		const { container } = render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();

		expect(container.querySelector('.icon-account_balance')).toBeInTheDocument();
		expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
		fireEvent.click(screen.getByText('Expand'));
		expect(container.querySelector('.icon-collapsed_area')).toBeInTheDocument();
	});

	// test first item has button tag and others have a(link)
	test('should render first item as button and the rest as a(link)', () => {
		const { container } = render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(container.querySelector('button[data-testid="button-item"]')).toBeInTheDocument();
		expect(container.querySelector('a[data-testid="alink-item"]')).toBeInTheDocument();
		//or count a links expect(container.querySelectorAll('a').length).toEqual(3);
	});

	// fixable, defaultIsCollapsed, collapseButtonPlacement ("top","bottom"), hideCollapseButton, size("mini","compact","default","large"), event onIsCollapsedChange (mock jest.fn)

	// QA test has tooltip
	// wait/verify for the fix

	//test is collapsed and tooltip has placement right

});
