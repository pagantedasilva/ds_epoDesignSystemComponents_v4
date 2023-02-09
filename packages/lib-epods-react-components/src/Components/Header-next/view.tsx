import React, { Fragment, KeyboardEvent, useState } from 'react';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { Avatar, Button, DropdownButton, Input } from '..';
import { Container } from '../../Lib/Container';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { Tooltip } from '../Tooltip';
import { headerRootStyles } from './styles';
import { IDummyProps } from './types';
import { Drawer } from '../Drawer';
import { ShortcutsPanel } from '../../Lib/KeyboardShortcuts/ui/ShortcutsPanel';
import { AppSwitcher } from '../AppSwitcher';
import { userData, UserData } from './mockData';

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
		<span
			{...props}
			onClick={(event: any) => onClick(event)}
			className={`${className} ${css({
				margin: '0 var(--epods--header-menu-margin-right)',
				fontWeight: 100,
				fontFamily: 'var(--epods--font-base-semibold)',
				paddingRight: '0',
				whiteSpace: 'nowrap',
			})}`}
		></span>
	);
};

const HeaderSubContainerLeft = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		<section
			{...props}
			aria-label="header section left" // todo-a11y: dynamic labeling?
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
				flex: 1,
			})}`}
		></section>
	);
};

const HeaderSubContainerRight = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		// todo-a11y: 1st section: utilities - interface controls?
		<section
			{...props}
			aria-label="utilities - global controls" // todo-a11y: 2nd section: dynamic labeling?
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
			})}`}
		></section>
	);
};

/**
 * onClick & href ?
 * @param onClickEpoLogo
 */
 const HeaderLogo = ({ onClickEpoLogo, targetUrl, srcPath }: any) => {
	const onClick = (event: MouseEvent) => {
		if (onClickEpoLogo) {
			onClickEpoLogo(event);
		}
	};

	return (
		<a
			href={targetUrl}
			target="_blank"
			rel="noopener noreferrer"
			title={targetUrl}
			aria-label={targetUrl}
			onClick={(event: any) => onClick(event)}
		>
			<img src={srcPath} alt="Logo of the European Patent Office" width={125} height={60} />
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
		// hint: https://www.w3.org/WAI/ARIA/apg/example-index/landmarks/search.html
		<form role="search" aria-label='global search'>
			<Input
				clearable
				placeholder="Search"
				aria-label="search text"
				iconBefore="search"
				className="w-22-24 mr-m"
				onKeyDown={onKeyDown}
			/>
		</form>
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
		// todo-a11y: improve tooltip positions - default bottom besides for last element (left)
		// todo-a11y: improve tooltip text depending on state: <action> <element>
		// <action>: open/close - switch to
		// <element>: shortcut manager - dark theme/light theme
		<Tooltip content={tooltip} placement="bottom">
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
			autoFocus={true} // todo-a11y: improve autofocus > first relevant UI-control instead of close icon ?
			className="drawer"
			showBackdrop={false}
			anchor="right"
			size="compact"
			isOpen={activeKeyDrawer[activeKey]}
			// todo-a11y: to close ESC needs to be pressed twice, should only be pressed once
			onClose={() => {
				onCloseClick();
			}}
			offset="75px"
			noLateralMargins
			zIndex={1}
		// todo-a11y: dynamic aria-labeling for <aside> depending on children content > help / shortcut manager
		// todo-a11y: sections for children content?  > https://www.w3.org/WAI/ARIA/apg/example-index/landmarks/region.html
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
		epoLogoSrcPath,
		epoLogoTargetUrl,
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
		onClickVoiceCommand,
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
		globalNavigation: false,
	};

	const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
	const [activeKey, setActiveKey] = useState('create');
	const [dropdownLabel, setDropdownLabel] = useState('En');
	const [event, setEvent] = useState(null);
	const [size, setSize] = useState(0);
	const [loggedUserId, setLoggedUserId] = React.useState('1');
	const [loggedInUser, setLoggedInUser] = React.useState<UserData>({
		userId: '0',
		userName: '',
		allProjects: [],
		highlightedProjects: [],
	  });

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

	const handleGlobalNavigationClick = () => {
		setActiveKey('globalNavigation');
		setActiveKeyDrawer({ ...activeKeyDrawer, 'globalNavigation': true });
	};

	const handleDrawerClose = () => {
		setActiveKeyDrawer({ ...activeKeyDrawer, [activeKey]: false });
	};

	var mock = new MockAdapter(axios);
    mock.onGet("/user", { params: { loggedUserId } }).reply(200, {
      user: userData.find(user => user.userId.toString() === loggedUserId),
    });

    const fetchUsers = async () => {
      try {
        const result = await axios.get("/user", { params: { loggedUserId } });
        // console.log("user data from a user: ", result.data.user);
        // console.log("highlightedProjects: ", result.data.user.highlightedProjects);
        // console.log("allProjects: ", result.data.user.allProjects);
        setLoggedInUser(result.data);
		console.log('axios data result: ', result);
      } catch (e) {
        return [];
      }
    };

    React.useEffect(() => {
      fetchUsers();
    //   console.log('loggedInUser....... ', loggedInUser);
    }, [loggedUserId]);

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
							ariaLabel="open/close menu" // a11y-todo: fixed name vs dynamic label (depends on what´s inside)
							onUtilityClick={onHamburgerMenu}
						/>
					}
					{epoLogo && <HeaderLogo onClickEpoLogo={onClickEpoLogo} srcPath={epoLogoSrcPath} targetUrl={epoLogoTargetUrl} />}
					{neutralLogo}
					{productName && <HeaderTitle onClickProductName={onClickProductName}>{productName}</HeaderTitle>}
					{leftLayout}
				</HeaderSubContainerLeft>
				{ /* todo-a11y: check if aria-label is required when tooltip is available */}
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
							tooltip="open/close global search"
							ariaLabel="open/close global search"
							onUtilityClick={(event: MouseEvent) => {
								onClickSearchButton && onClickSearchButton(event);
							}}
						/>
					)}
					{connectivityStatus && (
						<UtilityComponent
							icon="cloud_off"
							tooltip="connectivity status"
							ariaLabel="connectivity status: whatstatus"
							onUtilityClick={(event: MouseEvent) => {
								onClickConnectivityStatus && onClickConnectivityStatus(event);
							}}
						/>
					)}
					{languageSelector && (
						<DropdownButton
							theme="tertiary-phantom"
							aria-label="switch language"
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
										aria-label="english"
										onClick={(event: any) => {
											setDropdownLabel('En');
											onClickLanguageSelector && onClickLanguageSelector(event);
										}}
									>
										English
									</Button>
									<Button
										className="my-m"
										theme="tertiary-phantom"
										iconBefore="french_language"
										aria-label="français"
										onClick={(event: any) => {
											setDropdownLabel('Fr');
											onClickLanguageSelector && onClickLanguageSelector(event);
										}}
									>
										français
									</Button>
									<Button
										className="mb-m"
										theme="tertiary-phantom"
										iconBefore="deutsch_language"
										aria-label="deutsch"
										onClick={(event: any) => {
											setDropdownLabel('De');
											onClickLanguageSelector && onClickLanguageSelector(event);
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
							tooltip="start/stop voice commands"
							ariaLabel="start/stop voice command"
							onUtilityClick={(event: MouseEvent) => {
								onClickVoiceCommand && onClickVoiceCommand(event);
							}}
						/>
					)}
					{themeSwitch && (
						<UtilityComponent
							icon="wb_sunny"
							tooltip="switch to dark/light theme"
							ariaLabel="switch to dark/light theme"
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
							tooltip="Keyboard shortcut"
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
							tooltip="Global navigation"
							ariaLabel="global navigation"
							onUtilityClick={(event: MouseEvent) => {
								onClickGlobalNavigation && onClickGlobalNavigation(event);
								handleGlobalNavigationClick();
							}}
						/>
					)}
					{username && <AvatarComponent username={username} onClickAvatar={onClickAvatar} />}
				</HeaderSubContainerRight>
			</HeaderContainer>
			{ /* todo-a11y: dynamic labeling for <aside> via h2 */}
			<DrawerContainer activeKeyDrawer={activeKeyDrawer} activeKey={activeKey} onKeyboardShortcutClick={handleKeyboardShortcutsClick} onCloseClick={handleDrawerClose}>
				{activeKey === 'keyboardShortcuts' && <ShortcutsPanel />}
				{activeKey === 'settings' && <h2 id="aside-label" className="h1">Settings</h2>}
				{activeKey === 'help' && <h2 id="aside-label" className="h1">Help</h2>}
				{activeKey === 'globalNavigation' && <AppSwitcher items={loggedInUser} />}
			</DrawerContainer>
				<Button onClick={() => setLoggedUserId('1')}>Pedro</Button>
				<Button onClick={() => setLoggedUserId('2')}>Manu</Button>
			  	<Button onClick={() => setLoggedUserId('3')}>Florinel</Button>
		</Container>
	);
};
