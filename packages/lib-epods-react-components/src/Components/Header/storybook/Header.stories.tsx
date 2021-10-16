import React, { useState } from 'react';

import { Header, HeaderProps } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Drawer } from '../../Drawer';
import { DrawerTitle } from '../../Drawer';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import { Button } from '../../Button';
import { Avatar } from '../../Avatar';
import { useStyletron } from '../../../Themes';

export default {
	title: 'Navigation/Header',
	component: Header,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {},
		docs: {
			description: {
				component: 'Header appears in the main region on the top of the page',
			},
		},
	},
};

const MenuSection = (
	<div style={{ display: 'flex', marginLeft: '6rem' }}>
		<div
			className="mr-l"
			style={{
				whiteSpace: 'nowrap',
			}}
		>
			<Link href={'#'} iconBefore="home">
				Go to Home
			</Link>
		</div>
		<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
			<Link href={'#'} iconBefore="account_balance">
				Go to Orders
			</Link>
		</div>
		<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
			<Link href={'#'} iconBefore="receipt">
				Go to Invoices
			</Link>
		</div>
	</div>
);

export const UtilityComponent = () => {
	const defaultConfig = {
		create: false,
		notifications: false,
		userProfile: false,
	};
	const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
	const [activeKey, setActiveKey] = useState('create');
	const [css]: any = useStyletron();

	return (
		<div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
			<Input
				placeholder="Placeholder"
				clearable
				value=""
				aria-label="Real label"
				iconBefore="search"
				className="w-22-24 mr-m"
			/>
			{/*These buttons are used till we implement the toolbar component */}
			<Button
				theme="toggle"
				iconBefore="create"
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['create']}
				onClick={() => {
					setActiveKey('create');
					setActiveKeyDrawer({ ...defaultConfig, create: true });
				}}
			/>
			<Button
				theme="toggle"
				iconBefore="notifications"
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['notifications']}
				onClick={() => {
					setActiveKey('notifications');
					setActiveKeyDrawer({ ...defaultConfig, notifications: true });
				}}
			/>
			<Button
				theme="toggle"

				style={{width: '60px'}}
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['userProfile']}
				onClick={() => {
					setActiveKey('userProfile');
					setActiveKeyDrawer({ ...defaultConfig, userProfile: true });
				}}
			>
					<Avatar name="Agustin Bernal" />
			</Button>
			<Drawer
				showBackdrop={false}
				anchor="right"
				isOpen={activeKeyDrawer[activeKey]}
				onClose={() => {
					setActiveKeyDrawer({ ...activeKeyDrawer, [activeKey]: false });
				}}
				offset="7.5rem"
			>
				<DrawerTitle>{activeKey.substring(0, 1).toUpperCase() + activeKey.substring(1)}</DrawerTitle>
			</Drawer>
		</div>
	);
};

export const LogoDrawerBrandNameHeader = ({ ...args }: HeaderProps) => {
			const [displaySidebar, setDisplaySidebar] = useState(false);

			return (
				<div style={{ margin: 0 }}>
					<Header
						id="header-basic"
						logo={'./EPO-logo.gif'}
						appName="This is a title"
						globalMenu
						onClickGlobalMenu={() => {
							setDisplaySidebar(displaySidebar => !displaySidebar);
						}}
						leftSide={MenuSection}
						rightSide={<UtilityComponent />}
						backgroundColor="white"
						zIndex={100}
					/>
					{displaySidebar && (
						<Sidebar>
							<SidebarGroup aria-label="Actions">
								<SidebarItem icon="account_balance" href="#">
									Menu Item
								</SidebarItem>
								<SidebarItem icon="account_balance" href="#" isActive>
									Medium menu item
								</SidebarItem>
								<SidebarItem icon="account_balance" href="#">
									This is a long menu item
								</SidebarItem>
								<SidebarItem icon="account_balance" href="#">
									This is a very very long menu item, This is a very very long menu item
								</SidebarItem>
							</SidebarGroup>
						</Sidebar>
					)}
				</div>
			);
		};

export const BrandNameAndDrawerMenuInHeader = () => {
	const [displaySidebar, setDisplaySidebar] = useState(false);

	return (
		<div style={{ margin: 0 }}>
			<Header
				appName="This is a title"
				globalMenu
				onClickGlobalMenu={() => {
					setDisplaySidebar(displaySidebar => !displaySidebar);
				}}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				backgroundColor="white"
				zIndex={100}
			/>
			{displaySidebar && (
				<Sidebar>
					<SidebarGroup aria-label="Actions">
						<SidebarItem icon="account_balance" href="#">
							Menu Item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#" isActive>
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			)}
		</div>
	);
};

export const OnlyDrawerMenuInHeader = () => {
	const [displaySidebar, setDisplaySidebar] = useState(false);

	return (
		<div style={{ margin: 0 }}>
			<Header
				globalMenu
				onClickGlobalMenu={() => {
					setDisplaySidebar(displaySidebar => !displaySidebar);
				}}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				backgroundColor="white"
				zIndex={101}
			/>
			{displaySidebar && (
				<Sidebar>
					<SidebarGroup aria-label="Actions">
						<SidebarItem icon="account_balance" href="#">
							Menu Item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#" isActive>
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="#">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			)}
		</div>
	);
};
