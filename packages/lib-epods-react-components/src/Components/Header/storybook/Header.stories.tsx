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

const icon = <img src={epoLogo} />;

const MenuSection = (
	<div style={{ display: 'flex', marginLeft: '6rem' }}>
		<div className="mr-l text-nowrap">
			<Link href={'#'} iconBefore="home">
				Go to Home 2
			</Link>
		</div>
		<div className="mr-l text-nowrap">
			<Link href={'#'} iconBefore="account_balance">
				Go to Orders
			</Link>
		</div>
		<div className="mr-l text-nowrap">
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
				className="w-22-24"
			/>
			{/*These buttons are used till we implement the toolbar component */}
			<Button
				theme="toggle"
				iconBefore="create"
				className="h-100 px-l border-0 rounded"
				isSelected={activeKeyDrawer['create']}
				onClick={() => {
					setActiveKey('create');
					setActiveKeyDrawer({ ...defaultConfig, create: true });
				}}
			/>
			<Button
				theme="toggle"
				iconBefore="notifications"
				className="h-100 px-l border-0 rounded"
				isSelected={activeKeyDrawer['notifications']}
				onClick={() => {
					setActiveKey('notifications');
					setActiveKeyDrawer({ ...defaultConfig, notifications: true });
				}}
			/>
			<Button
				theme="toggle"
				className="h-100 border-0 rounded"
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
						color: 'var(--epods--color-white)',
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

export const BasicHeader = ({ ...args }: IPropTypes) => {
	const [displaySidebar, setDisplaySidebar] = useState(false);

	return (
		<div style={{ margin: 0 }}>
			<Header
				id="header-basic"
				logo={epoLogo}
				appName={<span className="text-nowrap">"This is a title"</span>}
				hasDrawerMenu
				onClickDrawerMenu={() => {
					setDisplaySidebar(displaySidebar => !displaySidebar);
				}}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				backgroundColor="white"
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

export const OnlyDrawerMenuInHeader = ({ ...args }: IPropTypes) => {
	const [displaySidebar, setDisplaySidebar] = useState(false);

	return (
		<div style={{ margin: 0 }}>
			<Header
				appName={<span className="text-nowrap">"This is a title"</span>}
				hasDrawerMenu
				onClickDrawerMenu={() => setDisplaySidebar(displaySidebar => !displaySidebar)}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				zIndex={99}
				{...args}
			>
				<Drawer
					{...args}
					showBackdrop={false}
					anchor="left"
					isOpen={displaySidebar}
					onClose={() => {
						setDisplaySidebar(displaySidebar => !displaySidebar);
					}}
				>
					<DrawerTitle>Menu items</DrawerTitle>
					<div style={{ display: 'flex', flexDirection: 'column' }}>
						<div style={{ padding: 10 }}>
							<Link href={'#'} iconBefore="home">
								Go to Home 2
							</Link>
						</div>
						<div style={{ padding: 10 }}>
							<Link href={'#'} iconBefore="account_balance">
								Go to Orders
							</Link>
						</div>
						<div style={{ padding: 10 }}>
							<Link href={'#'} iconBefore="receipt">
								Go to Invoices
							</Link>
						</div>
					</div>
				</Drawer>
			</Header>
		</div>
	);
};

export const NoDrawerMenuInHeader = ({ ...args }: IPropTypes) => {
	return (
		<div style={{ margin: 0 }}>
			<Header
				logo={epoLogo}
				appName={<span className="text-nowrap">"This is a title"</span>}
				leftSide={MenuSection}
				rightSide={<UtilityComponent />}
				{...args}
			/>
		</div>
	);
};
