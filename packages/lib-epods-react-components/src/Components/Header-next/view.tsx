import React, { Fragment, KeyboardEvent, useState } from 'react';
import { Avatar, Button, DropdownButton, Input } from '..';
import { Container } from '../../Lib/Container';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { Tooltip } from '../Tooltip';
import { headerRootStyles } from './styles';
import { IDummyProps } from './types';
import { Drawer } from '../Drawer';
import { ShortcutsPanel } from '../../Lib/KeyboardShortcuts/ui/ShortcutsPanel';
import { props } from 'cypress/types/bluebird';

const HeaderContainer = ({ className, children, backgroundColor, zIndex, ...rest }: IDummyProps) => {
	const [css]: any = useStyletron();
	let cssClass = css(headerRootStyles({ backgroundColor, zIndex }));
	if (className) {
		cssClass = css(headerRootStyles({ backgroundColor, zIndex })) + ' ' + className;
	}

	return (
		<header data-epo={`epo-header-${meta.version}`} className={cssClass} {...rest}>
			{children}
		</header>
	);
};

const HeaderTitle = ({ onClickProductName, className, ...props }: any) => {
	const [css]: any = useStyletron();

	const onClick = (event: MouseEvent) => {
		if (onClickProductName) {
			onClickProductName(event);
		}
	};

	return (
		<div
			{...props}
			onClick={(event: any) => onClick(event)}
			className={`${className} ${css({
				margin: '0 var(--epods--header-menu-margin-right)',
				fontWeight: 100,
				fontFamily: 'var(--epods--font-base-semibold)',
				paddingRight: '0',
				whiteSpace: 'nowrap',
			})}`}
		></div>
	);
};

const HeaderSubContainerLeft = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		<div
			{...props}
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
				flex: 1,
			})}`}
		></div>
	);
};

const HeaderSubContainerRight = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		<div
			{...props}
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
			})}`}
		></div>
	);
};

/**
 * onClick & href ?
 * @param onClickEpoLogo
 */
const HeaderLogo = ({ onClickEpoLogo }: { onClickEpoLogo?: (event: any) => void }) => {
	const onClick = (event: MouseEvent) => {
		if (onClickEpoLogo) {
			onClickEpoLogo(event);
		}
	};

	return (
		<a
			href="[targetURL]" // Were does the target URL come from?
			title="Go to EPO Homepage"
			aria-label="Go to EPO Homepage"
			onClick={(event: any) => onClick(event)}
		>
			{/* EPO logo SVG / IMG ? Where is it stored? */}
			<img src="images/epo-logo_colored.png" alt="Logo of the European Patent Office" />
		</a>
	);
};

const SearchBar = ({ onSearchType, onSearch }: any) => {
	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (onSearchType) {
			onSearchType(event);
		}
	};
	return (
		<Input
			clearable
			placeholder="Search"
			aria-label="global search"
			iconBefore="search"
			className="w-22-24 mr-m"
			onKeyDown={onKeyDown}
		/>
	);
};

const UtilityComponent = ({
	icon,
	tooltip,
	ariaLabel,
	onUtilityClick,
}: {
	icon: string;
	tooltip: string;
	ariaLabel?: string;
	onUtilityClick?: (event: any) => any;
}) => {
	return (
		<Tooltip content={tooltip} placement="auto">
			<Button
				theme="toggle"
				iconBefore={icon}
				aria-label={ariaLabel}
				className="h-100 px-l border-0 rounded-0"
				onClick={onUtilityClick}
			/>
		</Tooltip>
	);
};

const AvatarComponent = ({ username, onClickAvatar }: { username: string; onClickAvatar?: (event: any) => void }) => {
	const onClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
		if (onClickAvatar) {
			onClickAvatar(event);
		}
	};

	return (
		<Button theme="toggle" style={{ width: '60px' }} className="h-100 px-l border-0 rounded-0" onClick={onClick}>
			<Avatar name={username} />
		</Button>
	);
};

const switchTheme = (event: any) => {
	const target = event.target.closest('#theme-switcher-control');
	const targetClasses = target.getAttribute('class');
	let targetClass;
	if (targetClasses === null) {
		targetClass = 'dark';
	} else {
		const classesWithSwitchedThemeValue = targetClasses.includes('light')
			? targetClasses.replace('light', 'dark')
			: targetClasses.replace('dark', 'light');
		targetClass = classesWithSwitchedThemeValue;
	}
	target && target.setAttribute('class', targetClass);
};

const DrawerContainer = (props: { activeKeyDrawer: any; activeKey: string; onKeyboardShortcutClick: any; onCloseClick: any; children: React.ReactNode }) => {
	const { activeKeyDrawer, activeKey, onCloseClick, children } = props;

	return (
		<Drawer
			autoFocus={true}
			className="drawer"
			showBackdrop={false}
			anchor="right"
			size="compact"
			isOpen={activeKeyDrawer[activeKey]}
			onClose={() => {
				onCloseClick();
			}}
			offset="75px"
			noLateralMargins
			zIndex={1}
		>
			<div className="d-flex flex-column h-100" style={({ width: '400px' })}>
				<div className="flex-grow-1 scrollable-y">
					{children}
				</div>
			</div>
		</Drawer>
	);
};

export const View = (props: IDummyProps) => {
	const {
		epoLogo,
		onClickEpoLogo,
		hamburgerMenu,
		onHamburgerMenu,
		neutralLogo,
		productName,
		onClickProductName,
		leftLayout,
		rightLayout,
		search,
		onSearchType,
		searchButton,
		connectivityStatus,
		languageSelector,
		voiceCommand,
		themeSwitch,
		onThemeSwitch,
		secondWindow,
		keyboardShortcut,
		onClickKeyboardShortcut,
		settings,
		help,
		globalNavigation,
		onClickSearchButton,
		onClickConnectivityStatus,
		onClickSecondWindow,
		onClickHelp,
		onClickGlobalNavigation,
		customUtilities,
		username,
		onClickAvatar,
		onClickLanguageSelector,
		onClickSettings,
		backgroundColor = 'var(--epods--color-bg)',
		...rest
	} = props;

	// TODO: After defining behavior the initial state will most likely be an input (REVIEW)
	const defaultConfig = {
		keyboardShortcuts: false,
		settings: false,
		help: false,
		userProfile: false,
	};

	const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
	const [activeKey, setActiveKey] = useState('create');
	const [dropdownLabel, setDropdownLabel] = useState('En');
	const [event, setEvent] = useState(null);
	const [size, setSize] = useState(0);

	const handleKeyboardShortcutsClick = () => {
		setActiveKey('keyboardShortcuts');
		setActiveKeyDrawer({ ...activeKeyDrawer, 'keyboardShortcuts': true });
	};

	const handleSettingsClick = () => {
		setActiveKey('settings');
		setActiveKeyDrawer({ ...activeKeyDrawer, 'settings': true });
	};

	const handleHelpClick = () => {
		setActiveKey('help');
		setActiveKeyDrawer({ ...activeKeyDrawer, 'help': true });
	};

	const handleDrawerClose = () => {
		setActiveKeyDrawer({ ...activeKeyDrawer, [activeKey]: false });
	};

	return (
		<Container definition={[]}
			onChange={(_vars: any, _size: any) => {
				setSize(_size);
				console.log(size)
			}}>
			<HeaderContainer backgroundColor={backgroundColor} {...rest}>
				<HeaderSubContainerLeft>
					{/* Hamburger menu should only shown in tablet & mobile */}
					{
						(hamburgerMenu && size <= 960) &&
						<UtilityComponent icon="menu"
							tooltip="menu"
							ariaLabel="menu"
							onUtilityClick={onHamburgerMenu}
						/>
					}
					{epoLogo && <HeaderLogo onClickEpoLogo={onClickEpoLogo} />}
					{neutralLogo}
					{productName && <HeaderTitle onClickProductName={onClickProductName}>{productName}</HeaderTitle>}
					{leftLayout}
				</HeaderSubContainerLeft>
				<HeaderSubContainerRight>
					{rightLayout}
					{search && <SearchBar onSearchType={onSearchType} />}
					{customUtilities &&
						customUtilities.map((utility, i) => {
							const key = new Date().toDateString() + i;
							return <Fragment key={key}>{utility.content}</Fragment>;
						})}
					{searchButton && (
						<UtilityComponent
							icon="search"
							tooltip="search button"
							ariaLabel="search button"
							onUtilityClick={(event: MouseEvent) => {
								onClickSearchButton && onClickSearchButton(event);
							}}
						/>
					)}
					{connectivityStatus && (
						<UtilityComponent
							icon="cloud_off"
							tooltip="connectivity status"
							ariaLabel="connectivity status"
							onUtilityClick={(event: MouseEvent) => {
								onClickConnectivityStatus && onClickConnectivityStatus(event);
							}}
						/>
					)}
					{languageSelector && (
						<DropdownButton
							theme="tertiary-phantom"
							aria-label="language selector"
							buttonClassName="h-100"
							className="h-100 d-flex align-items-center"
							style={{ width: '60px' }}
							styleListContainer={{
								width: '300px',
							}}
							callToClose={event}
							onItemSelect={(item: any) => console.log('selected item', item)}
							nestedComponent={
								<div className="bg px-s d-flex flex-column">
									<Button
										className="mt-m"
										theme="tertiary-phantom"
										iconBefore="english_language"
										aria-label="english language"
										onClick={(event: any) => {
											setDropdownLabel('En');
											setEvent(event);
										}}
									>
										English
									</Button>
									<Button
										className="my-m"
										theme="tertiary-phantom"
										iconBefore="french_language"
										aria-label="français language"
										onClick={(event: any) => {
											setDropdownLabel('Fr');
											setEvent(event);
										}}
									>
										français
									</Button>
									<Button
										className="mb-m"
										theme="tertiary-phantom"
										iconBefore="deutsch_language"
										aria-label="deutsch language"
										onClick={(event: any) => {
											setDropdownLabel('De');
											setEvent(event);
										}}
									>
										Deutsch
									</Button>
								</div>
							}
						>
							{dropdownLabel}
						</DropdownButton>
					)}
					{voiceCommand && (
						<UtilityComponent
							icon="mic"
							tooltip="voice command"
							ariaLabel="voice command"
							onUtilityClick={(event: MouseEvent) => {
								onClickLanguageSelector && onClickLanguageSelector(event);
							}}
						/>
					)}
					{themeSwitch && (
						<UtilityComponent
							icon="wb_sunny"
							tooltip="theme change"
							ariaLabel="theme change"
							onUtilityClick={(event: MouseEvent) => {
								switchTheme(event);
								onThemeSwitch && onThemeSwitch(event);
							}}
						/>
					)}
					{secondWindow && (
						<UtilityComponent
							icon="window_expand"
							tooltip="second window"
							ariaLabel="second window"
							onUtilityClick={(event: MouseEvent) => {
								onClickSecondWindow && onClickSecondWindow(event);
							}}
						/>
					)}
					{keyboardShortcut && (
						<UtilityComponent
							icon="keyboard"
							tooltip="keyboard shortcut"
							ariaLabel="keyboard shortcut"
							onUtilityClick={(event: MouseEvent) => {
								onClickKeyboardShortcut && onClickKeyboardShortcut(event);
								handleKeyboardShortcutsClick();
							}}
						/>
					)}
					{settings && (
						<UtilityComponent
							icon="settings"
							tooltip="settings"
							ariaLabel="settings"
							onUtilityClick={(event: MouseEvent) => {
								onClickSettings && onClickSettings(event);
								handleSettingsClick();
							}}
						/>
					)}
					{help && (
						<UtilityComponent
							icon="help_outline"
							tooltip="help"
							ariaLabel="help"
							onUtilityClick={(event: MouseEvent) => {
								onClickHelp && onClickHelp(event);
								handleHelpClick();
							}}
						/>
					)}
					{globalNavigation && (
						<UtilityComponent
							icon="apps"
							tooltip="global navigation"
							ariaLabel="global navigation"
							onUtilityClick={(event: MouseEvent) => {
								onClickGlobalNavigation && onClickGlobalNavigation(event);
							}}
						/>
					)}
					{username && <AvatarComponent username={username} onClickAvatar={onClickAvatar} />}
				</HeaderSubContainerRight>
			</HeaderContainer>
			<DrawerContainer activeKeyDrawer={activeKeyDrawer} activeKey={activeKey} onKeyboardShortcutClick={handleKeyboardShortcutsClick} onCloseClick={handleDrawerClose}>
				{activeKey === 'keyboardShortcuts' && <ShortcutsPanel onClose={handleDrawerClose} />}
				{activeKey === 'settings' && <h1>Settings</h1>}
				{activeKey === 'help' && <h1>Help</h1>}
			</DrawerContainer>
		</Container>
	);
};

export const SubHeaderContainer = (props: any) => {
	const [css]: any = useStyletron();
	const { size = 'default' } = props
	const _size: any = {
		'mini': '35px',
		'compact': '45px',
		'default': '55px',
		'large': '65px'
	}
	return (
		<div className={`${css({
			backgroundColor: 'var(--epods--color-bg-heading)',
			borderBottom: '1px solid var(--epods--color-border-light)',
			height: _size[size],
			display: 'flex',
			alignItems: 'center'
		})} ${props.className} `}>
			{props.children}
		</div>
	)
}