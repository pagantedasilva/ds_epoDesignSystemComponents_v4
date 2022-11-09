/* eslint-disable no-script-url */
import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { useStyletron } from '../../../Themes';
import { Sidebar, SidebarItem, SidebarGroup } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Sidebar component', () => {
	const [css] = useStyletron();
	const SidebarWithThemeDefault = wrappedWithTheme(
		<div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex', overflow: 'hidden' })}>
			<div
				className={css({
					backgroundColor: 'var(--epods--color-bg)',
					height: '100%',
					/* overflowX: 'hidden',
					overflowY: 'hidden', */
				})}
			>
				<Sidebar
					widthExpanded='300px'
					defaultIsCollapsed = {false}
					bottomGroup={
						<SidebarGroup aria-label="Actions" className={`border-top border-light`}>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary" className={`border-bottom border-light`}>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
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
	,);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<SidebarWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	xtest('is rendered', () => {
		render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();
	});

	xtest('is rendered with base icons', async () => {
		const { container } = render(<SidebarWithThemeDefault />);

		expect(screen.getByText('Menu item')).toBeInTheDocument();
		expect(screen.getByText('Medium menu item')).toBeInTheDocument();
		expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
		expect(
			screen.getByText('This is a very very long menu item, This is a very very long menu item'),
		).toBeInTheDocument();

		expect(container.querySelector('.icon-account_balance')).toBeInTheDocument();
		expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('Expand'));
		expect(container.querySelector('.icon-collapsed_area')).toBeInTheDocument();
	});

	//test has tooltip?
	test('should have tooltip', () => { 
		render(<SidebarWithThemeDefault />);
	});

	//test is collapsed and tooltip has placement right

	//test Sidebar needs to have either one of `children` or `bottomGroup` passed as prop
});
