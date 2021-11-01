import React from 'react';
import { ISmartProps } from './types';

import { SidebarItemProps as _SidebarItemProps } from './types';
import { SidebarGroupProps as _SidebarGroupProps } from './types';
import { CustomSidebar, SidebarItem as _SidebarItem, SidebarGroup as _SidebarGroup } from './view-rewrite';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type SidebarItemProps = _SidebarItemProps;
export type SidebarGroupProps = _SidebarGroupProps;

export type SideBarProps = ISmartProps;

export const Sidebar = CustomSidebar;
export const SideBar = CustomSidebar;
export const SidebarItem = _SidebarItem;
export const SidebarGroup = _SidebarGroup;

export const TestSidebar = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Sidebar {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
