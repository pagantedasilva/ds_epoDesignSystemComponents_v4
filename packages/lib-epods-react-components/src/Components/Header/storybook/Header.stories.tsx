import React, { useState } from 'react';

import { DocHeader as Header, IPropTypes } from './HeaderDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DocInput as Input } from '../../Input/storybook/InputDoc';
import { DocLink as Link } from '../../Link/storybook/LinkDoc';
import { DocDrawer as Drawer } from '../../Drawer/storybook/DrawerDoc';
import { DrawerTitle } from '../../Drawer';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

import epoLogo from './EPO-logo.gif';
import * as meta from '../../meta-data.json';

export default {
	title: 'Navigation/Header',
	component: Header,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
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
				className="h-100 border-0 rounded-0"
				isSelected={activeKeyDrawer['userProfile']}
				onClick={() => {
					setActiveKey('userProfile');
					setActiveKeyDrawer({ ...defaultConfig, userProfile: true });
				}}
			>
				<span
					className={css({
						padding: '0.7rem',
						fontSize: '1.4rem',
						borderRadius: '50%',
						color: 'var(--epods--color-text-primary-contrast)',
						lineHeight: '1.8rem',
						backgroundColor: 'var(--epods--color-bluegrey-500)',
					})}
				>
					AB
				</span>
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

export const LogoDrawerBrandNameHeader = ({ ...args }: IPropTypes) => {
	const [displaySidebar, setDisplaySidebar] = useState(false);

	return (
		<div style={{ margin: 0 }}>
			<Header
				id="header-basic"
				logo={epoLogo}
				appName="This is a title"
				hasDrawerMenu
				onClickDrawerMenu={() => {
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
				hasDrawerMenu
				onClickDrawerMenu={() => {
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
				hasDrawerMenu
				onClickDrawerMenu={() => {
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

export const SampleHeaderWithoutFlexLayout = () => {
	const [displaySidebar, setDisplaySidebar] = useState(false);
	const [css] = useStyletron();

	return (
		<div className={css({ margin: 0 })}>
			<Header
				hasDrawerMenu
				onClickDrawerMenu={() => {
					setDisplaySidebar(displaySidebar => !displaySidebar);
				}}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				backgroundColor="var(--epods--color-bg)"
				zIndex={101}
			/>
			<div
				className={css({
					background: 'var(--epods--color-bg)',
					boxShadow: '0.3rem 0rem 0.3rem -0.3rem gray',
					height: '100vh',
					overflow: 'hidden',
					display: 'flex',
				})}
			>
				{displaySidebar && (
					<Sidebar>
						<SidebarGroup aria-label="Actions" className="border-top-0">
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
				<div className={'p-m ' + css({ display: 'flex', flex: '1', flexDirection: 'column' })}>
					<h1>Container application</h1>
					<p>The current implementation is a sample of using header without Flex Layout libray</p>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
						laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
						voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
						non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
					</p>
				</div>
			</div>
		</div>
	);
};
