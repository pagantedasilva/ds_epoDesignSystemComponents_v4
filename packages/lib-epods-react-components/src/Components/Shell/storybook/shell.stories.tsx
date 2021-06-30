import React, { useState } from 'react';
import { Shell } from '..';
import { Button } from '../../Button';
import { DocDrawer as Drawer, IPropTypes as IDrawerPropTypes } from '../../Drawer/storybook/DrawerDoc';
import { DrawerSubtitle, DrawerTitle } from '../../Drawer';
import { Sidebar, SidebarItem, SidebarGroup } from '../../Sidebar';
import { Wrapper } from '../styles';

export default {
	title: 'Experimental/Shell',
	component: Shell,
	argTypes: {},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const wDrawer = (args: IDrawerPropTypes) => {
	const [isDrawerOpen, setIsDrawerOpen] = useState(true);
	return (
		<div>
			<Button
				className="m-m"
				onClick={() => {
					setIsDrawerOpen(true);
				}}
			>
				Open Drawer
			</Button>
			<Drawer
				{...args}
				showBackdrop={false}
				anchor="top"
				isOpen={isDrawerOpen}
				size="full"
				onClose={() => {
					setIsDrawerOpen(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Shell />
			</Drawer>
		</div>
	);
};

export function wSidebar() {
	return (
		<Wrapper>
			<Sidebar>
				<SidebarGroup aria-label="Actions">
					<SidebarItem icon="account_balance" href="#">
						Menu Item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#" isactive="true">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			</Sidebar>
			<Shell />
		</Wrapper>
	);
}
