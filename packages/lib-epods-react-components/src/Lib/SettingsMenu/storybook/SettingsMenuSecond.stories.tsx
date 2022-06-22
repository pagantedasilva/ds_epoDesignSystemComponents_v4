import React, { useCallback, useEffect } from 'react';

import { Button } from '../../../Components/Button';
import { Link } from '../../../Components/Link';
import { Breadcrumbs } from '../../../Components/Breadcrumbs';
import { Drawer } from '../../../Components/Drawer';
import { DataTable } from '../../../Components/Data-table';
import { Column } from '../../../Components/Column';

import { KeyboardShortcutsProvider } from '../../KeyboardShortcuts';
import './style.scss';
import { Settings } from '../../../Icons/Settings';

import useSettingsMenu from '../hooks/useSettingsMenu';
import { shortcuts } from '../keyboardShortcuts';
import { useKeyboardManagerState } from '../../KeyboardShortcuts/hooks/useKeyboardManagerState';
import { shortcutToString } from '../../KeyboardShortcuts/utils/shortcutToString';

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

	const { state } = useKeyboardManagerState();
	const { shortcuts } = state;

	useEffect(() => {
		Object.values(shortcuts).forEach((key) => {
			key.keys = shortcutToString(key.keys);
			key.group = key.group ? key.group : 'General';
		})
	}, [shortcuts])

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

	const headerTemplate = (data: any) => {
		return (
			<span>
				<b>{data.group}</b>
			</span>
		);
	};

	const footerTemplate = (data: any) => {
		return (<></>);
	};

	return (
		<div className="drawerWrapperMain">
			<h2 style={{ color: '' }}>Available shortcuts</h2>
			<p>Shortcut and panel definitions are defined for demo purpose only.</p>

			<div className="card">
				<DataTable
					value={Object.values(shortcuts)}
					rowGroupMode="subheader"
					groupField="group"
					rowGroupHeaderTemplate={headerTemplate}
					rowGroupFooterTemplate={footerTemplate}
				>
					<Column field="name" header="Function"></Column>
					<Column field="keys" header="Shortcut"></Column>
				</DataTable>
			</div>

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
							<h2 className="mt-0 mb-m">Settings</h2>
							<SettingsMenuSearch menuState={menuState} />
							<SettingsMenuBreadcrumb />
						</div>
					</div>
					<div><hr role="presentation" className="border-light" /></div>
					<div className="flex-grow-1 scrollable-y mt-s mb-s ml-m pr-m">
						<MenuDisplay />
					</div>
				</div>
			</Drawer >
		</div>
	);
};

export const SettingsMenu = (arg: any) => {
	return (
		// <KeyboardShortcutsProvider allShortcuts={shortcuts} disableManagement disableSpotlight>
		<KeyboardShortcutsProvider id="Settings menu custom test project" allShortcuts={shortcuts}>
			<View />
		</KeyboardShortcutsProvider>
	);
};
