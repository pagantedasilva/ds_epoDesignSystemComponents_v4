import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Style } from '../../../Icons/Style';
import { Keyboard } from '../../../Icons/Keyboard';
import { Language } from '../../../Icons/Language';
import { Search } from '../../../Icons/Search';
import { Accessibility } from '../../../Icons/Accessibility';
import { Navigation } from '../../../Icons/Navigation';
import { Warning } from '../../../Icons/Warning';
import { VerifiedUser } from '../../../Icons/VerifiedUser';
import { DevicesOther } from '../../../Icons/DevicesOther';
import { useKeyboardShortcut } from '../../KeyboardShortcuts/hooks/useKeyboardShortcut';
import { KeyboardArrowRight } from '../../../Icons/KeyboardArrowRight';
import { ShortcutsPanel } from '../../KeyboardShortcuts/ui/ShortcutsPanel';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Input } from '../../../Components/Input';
import Fuse from 'fuse.js';

const SuperCard: React.FC<any> = ({ title, subTitle, icon }) => {
	return (
		<div className="super-card">
			<div className="content	">
				<div className="content-icon">{icon && icon}</div>
				<div className="content-text">
					<span className="content-title d-block">{title && title}</span>
					<span className="content-subTitle">{subTitle && subTitle}</span>
				</div>
			</div>
			<KeyboardArrowRight />
		</div>
	);
};

const SettingsMenuDefaultList: React.FC<any> = ({ menuList, setMenuState }) => {
	function openPanel(title: string) {
		setMenuState(title);
	}
	return (
		<FocusManager whitelistSelector="button" direction={ArrowDirection.UpDown}>
			<section>
				<h3 className="visually-hidden">Main items</h3>
				<ul className="default-list">
					{menuList.map((val: { title: string; description: any; icon: any; }, idx: React.Key | null | undefined) => (
						<li key={val.title ? val.title.toLowerCase() : idx}>
							<button onClick={() => openPanel(val.title)}>
								<SuperCard
									title={val.title}
									subTitle={val.description}
									icon={val.icon ? val.icon : <Warning />}
								/>
							</button>
						</li>
					))}
				</ul>
			</section>
		</FocusManager>
	);
};

const useSettingsMenu = () => {
	const [openDrawer, setOpenDrawer] = useState(false);
	const [menuState, setMenuState] = useState('default');
	const [query, setQuery] = useState('');
	const ref = useRef(null);

	useEffect(() => {
		// @ts-ignore: Object is possibly 'null'.
		!openDrawer && ref.current.focus();
	}, [openDrawer]);

	const menuSettings = useMemo(
		() => [
			{
				title: 'Styling',
				description: 'Edit your theme-colours and interface styling',
				icon: <Style />,
				panel: <span>Styling</span>,
			},
			{
				title: 'Keyboard shortcuts',
				description: 'Manage and customize your shortcuts',
				icon: <Keyboard />,
				panel: <ShortcutsPanel />,
			},
			{
				title: 'Localisation and language',
				description: 'Language and localisation settings',
				icon: <Language />,
				panel: <span>Localisation</span>,
			},
			{
				title: 'Customisation',
				description: 'App specific user settings',
				icon: <VerifiedUser />,
				panel: <span>Customisation</span>,
			},
			{
				title: 'Search',
				description: 'Modify your search settings',
				icon: <Search />,
				panel: <span>Search</span>,
			},
			{
				title: 'Accessibility',
				description: 'Enable advanced accessibility features',
				icon: <Accessibility />,
				panel: <span>Accessibility</span>,
			},
			{
				title: 'Navigation',
				description: 'Enhance your navigation settings',
				icon: <Navigation />,
				panel: <span>Navigation</span>,
			},
			{
				title: 'Product specific',
				description: 'Product specific options',
				icon: <DevicesOther />,
				panel: <span>Product</span>,
			},
			{
				title: 'Privacy and safety',
				description: 'Privacy and security settings',
				icon: <VerifiedUser />,
				panel: <span>Privacy</span>,
			},
		],
		[],
	);

	// menuState parameter must be equal to title !!!
	useKeyboardShortcut({
		id: 'Shortcuts_Manager_Panel',
		handler: () => {
			setMenuState('Keyboard shortcuts');
			setOpenDrawer(true);
		},
	});

	useKeyboardShortcut({
		id: 'A0',
		handler: () => {
			setMenuState('default');
			setOpenDrawer(true);
		},
	});

	useKeyboardShortcut({
		id: 'A1',
		handler: () => {
			setMenuState('Styling');
			setOpenDrawer(true);
		},
	});
	useKeyboardShortcut({
		id: 'A2',
		handler: () => {
			setMenuState('Keyboard shortcuts');
			setOpenDrawer(true);
		},
	});

	useKeyboardShortcut({
		id: 'A3',
		handler: () => {
			setMenuState('Localisation and language');
			setOpenDrawer(true);
		},
	});

	useKeyboardShortcut({
		id: 'A4',
		handler: () => {
			setMenuState('Customisation');
			setOpenDrawer(true);
		},
	});
	useKeyboardShortcut({
		id: 'A5',
		handler: () => {
			setMenuState('Search');
			setOpenDrawer(true);
		},
	});
	useKeyboardShortcut({
		id: 'A6',
		handler: () => {
			setMenuState('Accessibility');
			setOpenDrawer(true);
		},
	});

	const fuse = new Fuse(menuSettings, {
		keys: ['title', 'description'],
	});

	function handleOnSearch({ currentTarget = {} }: any) {
		setQuery(currentTarget.value);
	}

	const SettingsMenuSearch: React.FC<any> = ({ menuState }) => {
		if (menuState !== 'Keyboard shortcuts')
			return (<Input
				placeholder="Search in settings"
				aria-label="Search in settings"
				iconBefore="search"
				onFocus={handleOnSearch}
				clearable
				className="mb-m"
			/>);
		return null;
	};

	const menuOutput = query ? fuse.search(query) : menuSettings;

	const MenuDisplay = () => {
		return (
			<>
				{menuState === 'default' && (
					<SettingsMenuDefaultList
						menuList={menuOutput}
						setMenuState={setMenuState}
					/>
				)}
				{menuSettings.map(
					(val: any) =>
						val.title === menuState && (
							<React.Fragment key={val.title}>{val.panel}</React.Fragment>
						),
				)}
			</>
		);
	};

	return {
		openDrawer,
		setOpenDrawer,
		menuState,
		setMenuState,
		menuSettings,
		ref,
		MenuDisplay,
		SettingsMenuSearch,
	};
};

export default useSettingsMenu;
