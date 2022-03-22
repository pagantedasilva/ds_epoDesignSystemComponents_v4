import React, { useCallback } from 'react';

import { Button } from '../../../Components/Button';
import { Link } from '../../../Components/Link';
import { Breadcrumbs } from '../../../Components/Breadcrumbs';
import { Drawer } from '../../../Components/Drawer';

import { KeyboardShortcutsProvider } from '../../KeyboardShortcuts';
import './style.scss';
import { Settings } from '../../../Icons/Settings';

import useSettingsMenu from '../hooks/useSettingsMenu';
import useDrawer from '../hooks/useDrawer';
import { shortcuts } from '../keyboardShortcuts';

export default {
	title: 'Experimental/Settings Menu 2',
};

const View = (args: any) => {
	const {
		menuState,
		setMenuState,
		MenuDisplay,
		SettingsMenuSearch,
	} = useSettingsMenu();

	const {
		ref,
		openDrawer,
		setOpenDrawer,
	} = useDrawer();

	const OpenDrawer = useCallback(() => {
		return (
			<Button
				className="m-m"
				onClick={() => {
					setOpenDrawer(true);
				}}
				ref={ref}
			>
				Open Drawer (Alt + 0)
			</Button>
		);
	}, [ref, setOpenDrawer]);

	const SettingsMenuBreadcrumb = () => {
		if (!menuState || menuState !== 'default') {
			return (
				<Breadcrumbs>
					<Link as="button" aria-label="Settings main page" title="Settings main page"><Settings size="small" onClick={() => setMenuState('default')} /><span className="sr-only">Settings main page</span></Link>
					<span className="text-primary">{`${menuState}`}</span>
				</Breadcrumbs>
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
				showBackdrop={false}
				anchor="right"
				size="default"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
					// setMenuState('default');
				}}
				noLateralMargins
			>
				<div className="d-flex flex-column h-100">
					<div className="mx-m mt-m mb-s">
						<div className="drawer-header">
							<h1 className="mt-0 mb-m">Settings</h1>
							<SettingsMenuSearch menuState={menuState} />
							<SettingsMenuBreadcrumb />
						</div>
					</div>
					<div><hr role="presentation" className="border-light" /></div>
					<div className="flex-grow-1 scrollable-y mt-s mb-s ml-m pr-m">
						<MenuDisplay />
					</div>
					<div className="mx-m mt-s mb-m border-top border-light pt-m">
						<Button theme="tertiary">Settings (Alt + 0)</Button>
					</div>
				</div>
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
