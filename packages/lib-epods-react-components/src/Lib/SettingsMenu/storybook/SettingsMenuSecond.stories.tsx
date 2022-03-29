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
				autofocus // only set to make shortcuts available 	
				className="m-m"
				onClick={() => {
					setOpenDrawer(true);
				}}
				ref={ref}
			>
				Open Settings Panel (F2)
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
		<div className="drawerWrapperMain">
			<OpenDrawer />
			<h2 style={{ color: '' }}>Available shortcuts</h2>
			<p>Shortcut and panel definitions are defined for demo purpose only.</p>
			<table vertical-align="left">
				<thead>
					<tr align="left">
						<th width="285px">Function</th>
						<th>Shortcut</th>
					</tr>
				</thead>
				<tbody>
					<tr><td colspan="2"><strong>General</strong></td></tr>
					<tr align="left">
						<td>Open/Close shortcuts manager</td>
						<td>Ctrl + h</td>
					</tr>
					<tr align="left">
						<td>Toggle Spotlight</td>
						<td>Ctrl + SPACE</td>
					</tr>
					<tr align="left">
						<td>&nbsp;</td>
						<td></td>
						<td></td>
					</tr>
					<tr><td colspan="2"><strong>Settings panel</strong></td></tr>
					<tr align="left">
						<td>Open settings panel</td>
						<td>F2</td>
					</tr>
					<tr align="left">
						<td>Close active panel</td>
						<td>ESC</td>
					</tr>
					<tr align="left">
						<td>Open Styling panel</td>
						<td>Alt + Shift  + 1</td>
					</tr>
					<tr align="left">
						<td>Open shortcuts manager panel</td>
						<td>Alt + Shift + 2 or Shift + F2</td>
					</tr>
					<tr align="left">
						<td>Open Localisation/Language panel</td>
						<td>Alt + Shift  + 3</td>
					</tr>
					<tr align="left">
						<td>Open Customisation settings panel</td>
						<td>Alt + Shift  + 4</td>
					</tr>
					<tr align="left">
						<td>Open Search settings panel</td>
						<td>Alt + Shift  + 5</td>
					</tr>
					<tr align="left">
						<td>Open Accessibility settings panel</td>
						<td>Alt + Shift  + 6</td>
					</tr>
				</tbody>
			</table>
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
							<h2 className="mt-0 mb-m">Settings</h2>
							<SettingsMenuSearch menuState={menuState} />
							<SettingsMenuBreadcrumb />
						</div>
					</div>
					<div><hr role="presentation" className="border-light" /></div>
					<div className="flex-grow-1 scrollable-y mt-s mb-s ml-m pr-m">
						<MenuDisplay />
					</div>
					{ /*
					<div className="mx-m mt-s mb-m border-top border-light pt-m">
						<Button theme="tertiary">Settings (Alt + 0)</Button>
					</div>
					*/}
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
