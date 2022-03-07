import React, { useState, useEffect, useRef, useMemo } from 'react';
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
import { FormControl } from '../../../Components/Form-control';
import { Input } from '../../../Components/Input';
import Fuse from 'fuse.js';

const SuperCard = ({ title, subTitle, icon }) => {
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

const SettingsMenuDefaultList = ({ menuList, setMenuState }) => {
	function openPanel(title: string) {
		setMenuState(title);
	}
	return (
		<FocusManager whitelistSelector="button" direction={ArrowDirection.UpDown}>
			<section>
				<h3 className="visually-hidden">Main items</h3>
				<ul className="default-list">
					{menuList.map((val, idx) => (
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
		!openDrawer && ref.current.focus();
	}, [openDrawer]);

	const menuSettings = useMemo(
		() => [
			{
				title: 'Styling',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Style />,
				panel: <span>Styling</span>,
			},
			{
				title: 'Keyboard shortcuts',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Keyboard />,
				panel: <ShortcutsPanel />,
			},
			{
				title: 'Localisation and language',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Language />,
				panel: <span>Localisation</span>,
			},
			{
				title: 'Customisation',
				description: 'Lorem ipsum dolor sit elit',
				icon: null,
				panel: <span>Customisation</span>,
			},
			{
				title: 'Search',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Search />,
				panel: <span>Search</span>,
			},
			{
				title: 'Accessibility',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Accessibility />,
				panel: <span>Accessibility</span>,
			},
			{
				title: 'Navigation',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Navigation />,
				panel: <span>Navigation</span>,
			},
			{
				title: 'Product specific',
				description: 'Lorem ipsum dolor sit elit',
				icon: <DevicesOther />,
				panel: <span>Product</span>,
			},
			{
				title: 'Privacy and safety',
				description: 'Lorem ipsum dolor sit elit',
				icon: <VerifiedUser />,
				panel: <h1>Privacy</h1>,
			},
			{
				title: 'New Item',
				description: 'Lorem ipsum dolor sit elit',
				icon: <span>icon</span>,
				panel: <VerifiedUser />,
			},
		],
		[],
	);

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

	const fuse = new Fuse(menuSettings, {
		keys: ['title', 'description'],
	});

	function handleOnSearch({ currentTarget = {} }: any) {
		setQuery(currentTarget.value);
		console.log(fuse.search(currentTarget.value));
	}

	const SettingsMenuSearch = ({ menuState }) => (
		<FormControl>
			<Input
				placeholder="Search in settings"
				aria-label="Search in settings"
				iconBefore="search"
				onFocus={handleOnSearch}
				clearable
			/>
		</FormControl>
	);

	const menuOutput = query ? fuse.search(query) : menuSettings;

	const MenuDisplay = () => {
		if (menuState === 'default')
			return <SettingsMenuDefaultList menuList={menuOutput} setMenuState={setMenuState} />;
		return menuSettings.map(val => {
			if (val.title === menuState) {
				return val.panel;
			}
		});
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
