import React, { useCallback } from 'react';

import { Button } from '../../../Components/Button';
import { Drawer } from '../../../Components/Drawer';

import { KeyboardShortcutsProvider } from '../../KeyboardShortcuts';
import './style.scss';
import { KeyboardArrowRight } from '../../../Icons/KeyboardArrowRight';

import useSettingsMenu from '../hooks/useSettingsMenu';
import { shortcuts } from '../keyboardShortcuts';

export default {
	title: 'Experimental/Settings Menu 2',
};

const View = (args: any) => {
	const {
		ref,
		openDrawer,
		setOpenDrawer,
		menuState,
		setMenuState,
		MenuDisplay,
		SettingsMenuSearch,
	} = useSettingsMenu();

	const OpenDrawer = useCallback(() => {
		return (
			<Button
				className="m-m"
				onClick={() => {
					setOpenDrawer(true);
				}}
				ref={ref}
			>
				Open Drawer
			</Button>
		);
	}, [ref, setOpenDrawer]);

	const SettingsMenuBreadcrumb = () => {
		if (!menuState || menuState !== 'default') {
			return (
				<nav aria-label="Breadcrumb" className="breadcrumb">
					<ul>

						<li className="home">
							<Button aria-label="Go back to settings menu" iconBefore="home" onClick={() => setMenuState('default')} />

						</li>
						<li className="seperator">
							<KeyboardArrowRight />
						</li>
						<li>
							<span className="text-primary">{`${menuState}`}</span>
						</li>
					</ul>
				</nav>
			);
		}
		return null;
	};

	return (
		<div className="drawerWrapperMain is NOT rendered">
			<OpenDrawer />
			<Drawer
				autoFocus={true}
				className="drawer"
				{...args}
				showBackdrop={false}
				anchor="right"
				size="auto"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
					setMenuState('default');
				}}
				maintitle="Settings"
			>
				<div className="drawer-header">
					{/* <SettingsMenuTitle /> */}
					<SettingsMenuSearch menuState={menuState} />
					<SettingsMenuBreadcrumb />
				</div>
				<hr role="presentation" />
				<MenuDisplay />
			</Drawer >
		</div>
	);
};

export const SettingsMenu = (arg: any) => {
	return (
		// <KeyboardShortcutsProvider allShortcuts={shortcuts} disableManagement disableSpotlight>
		<KeyboardShortcutsProvider allShortcuts={shortcuts}>
			<View />
		</KeyboardShortcutsProvider>
	);
};
