import React, { Fragment, useState } from 'react';
import { Avatar, Button } from '..';
import { Container } from '../../Lib/Container';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { headerRootStyles } from './styles';
import { ActiveDrawerType, IDummyProps } from './types';
import { Drawer } from '../Drawer';
import { ShortcutsPanel } from '../../Lib/KeyboardShortcuts/ui/ShortcutsPanel';
import { AppSwitcher } from '../AppSwitcher';
import LanguageSelector from './components/LanguageSelector';
import TooltipButton from './components/TooltipButton';
import SearchBar from './components/SearchBar';
import LeftContainer from './components/LeftContainer';
import RightContainer from './components/RightContainer';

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


// const HeaderSubContainerRight = ({ className, ...props }: any) => {
// 	const [css]: any = useStyletron();

// 	const basicClassname = `${css({
// 		display: 'flex',
// 		height: '100%',
// 		alignItems: 'center',
// 	})}`;
// 	const headerRightSubContainer = className ? `${className} ${basicClassname}` : basicClassname;

// 	return (
// 		// todo-a11y: 1st section: utilities - interface controls?
// 		<section
// 			{...props}
// 			aria-label="utilities - global controls" // todo-a11y: 2nd section: dynamic labeling?
// 			className={headerRightSubContainer}
// 		></section>
// 	);
// };

// const AvatarComponent = ({ username, onClickAvatar }: { username: string; onClickAvatar?: (event: any) => void }) => {
// 	const onClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
// 		if (onClickAvatar) {
// 			onClickAvatar(event);
// 		}
// 	};

// 	return (
// 		<Button theme="toggle" style={{ width: '60px' }} className="h-100 px-l border-0 rounded-0" onClick={onClick}>
// 			<Avatar name={username} />
// 		</Button>
// 	);
// };

// const switchTheme = (event: any) => {
// 	const target = event.target.closest('#theme-switcher-control');
// 	const targetClasses = target.getAttribute('class');
// 	let targetClass;
// 	if (targetClasses === null) {
// 		targetClass = 'dark';
// 	} else {
// 		const classesWithSwitchedThemeValue = targetClasses.includes('light')
// 			? targetClasses.replace('light', 'dark')
// 			: targetClasses.replace('dark', 'light');
// 		targetClass = classesWithSwitchedThemeValue;
// 	}
// 	target && target.setAttribute('class', targetClass);
// };

const DrawerContainer = (props: {
	activeKeyDrawer: any;
	activeKey: string;
	onKeyboardShortcutClick: any;
	onCloseClick: any;
	children: React.ReactNode;
}) => {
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
			<div className="d-flex flex-column h-100" style={({ width: '400px', paddingTop: '40px' })}>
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
		loggedInUser,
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

	const [event, setEvent] = useState(null);
	const [size, setSize] = useState(0);

	const handleKeyboardShortcutsClick = () => {
		setActiveKey('keyboardShortcuts');
		setActiveKeyDrawer({ ...activeKeyDrawer, keyboardShortcuts: true });
	};

	// const handleSettingsClick = () => {
	// 	setActiveKey('settings');
	// 	setActiveKeyDrawer({ ...activeKeyDrawer, settings: true });
	// };

	// const handleHelpClick = () => {
	// 	setActiveKey('help');
	// 	setActiveKeyDrawer({ ...activeKeyDrawer, help: true });
	// };

	// const handleGlobalNavigationClick = () => {
	// 	setActiveKey('globalNavigation');
	// 	setActiveKeyDrawer({ ...activeKeyDrawer, globalNavigation: true });
	// };

	const handleDrawerClose = () => {
		setActiveKeyDrawer({ ...activeKeyDrawer, [activeKey]: false });
	};

	return (
		<Container
			definition={[]}
			onChange={(_vars: any, _size: any) => {
				setSize(_size);
			}}
		>
			<HeaderContainer backgroundColor={backgroundColor} {...rest}>
				<LeftContainer
					leftLayout={leftLayout}
					hamburgerMenu={hamburgerMenu}
					epoLogo={epoLogo}
					neutralLogo={neutralLogo}
					size={size}
					productName={productName}
					onHamburgerMenu={onHamburgerMenu}
					onClickEpoLogo={onClickEpoLogo}
					epoLogoSrcPath={epoLogoSrcPath}
					epoLogoTargetUrl={epoLogoTargetUrl}
					onClickProductName={onClickProductName} />
				{/* todo-a11y: check if aria-label is required when tooltip is available */}
				<RightContainer
					rightLayout={rightLayout}
					search={search}
					onSearchType={onSearchType}
					customUtilities={customUtilities}
					searchButton={searchButton}
					onClickSearchButton={onClickSearchButton}
					connectivityStatus={connectivityStatus}
					onClickConnectivityStatus={onClickConnectivityStatus}
					languageSelector={languageSelector}
					onClickLanguageSelector={onClickLanguageSelector}
					voiceCommand={voiceCommand}
					onClickVoiceCommand={onClickVoiceCommand}
					themeSwitch={themeSwitch}
					onThemeSwitch={onThemeSwitch}
					secondWindow={secondWindow}
					onClickSecondWindow={onClickSecondWindow}
					keyboardShortcut={keyboardShortcut}
					onClickKeyboardShortcut={onClickKeyboardShortcut}
					settings={settings}
					onClickSettings={onClickSettings}
					help={help}
					onClickHelp={onClickHelp}
					globalNavigation={globalNavigation}
					onClickGlobalNavigation={onClickGlobalNavigation}
					username={username}
					onClickAvatar={onClickAvatar}
					setActiveKeyDrawer={setActiveKeyDrawer} />
				{/* <HeaderSubContainerRight>
					{rightLayout}
					{search && <SearchBar onSearchType={onSearchType} />}
					{customUtilities &&
						customUtilities.map((utility, i) => {
							const key = new Date().toDateString() + i;
							return <Fragment key={key}>{utility.content}</Fragment>;
						})}
					{searchButton && (
						<TooltipButton
							icon="search"
							tooltip="open/close global search"
							ariaLabel="open/close global search"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickSearchButton && onClickSearchButton(event);
							}}
						/>
					)}
					{connectivityStatus && (
						<TooltipButton
							icon="cloud_off"
							tooltip="connectivity status"
							ariaLabel="connectivity status: whatstatus"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickConnectivityStatus && onClickConnectivityStatus(event);
							}}
						/>
					)}
					{languageSelector && <LanguageSelector onClickLanguageSelector={onClickLanguageSelector} />}
					{voiceCommand && (
						<TooltipButton
							icon="mic"
							tooltip="start/stop voice commands"
							ariaLabel="start/stop voice command"
							testId="voiceCommand"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickVoiceCommand && onClickVoiceCommand(event);
							}}
						/>
					)}
					{themeSwitch && (
						<TooltipButton
							icon="wb_sunny"
							tooltip="switch to dark/light theme"
							ariaLabel="switch to dark/light theme"
							testId="themeSwitch"
							onClickTooltipButton={(event: MouseEvent) => {
								switchTheme(event);
								onThemeSwitch && onThemeSwitch(event);
							}}
						/>
					)}
					{secondWindow && (
						<TooltipButton
							icon="window_expand"
							tooltip="second window"
							ariaLabel="second window"
							testId="secondWindow"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickSecondWindow && onClickSecondWindow(event);
							}}
						/>
					)}
					{keyboardShortcut && (
						<TooltipButton
							icon="keyboard"
							tooltip="Keyboard shortcut"
							ariaLabel="keyboard shortcut"
							testId="keyboardShortcut"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickKeyboardShortcut && onClickKeyboardShortcut(event);
								handleKeyboardShortcutsClick();
							}}
						/>
					)}
					{settings && (
						<TooltipButton
							icon="settings"
							tooltip="settings"
							ariaLabel="settings"
							testId="settings"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickSettings && onClickSettings(event);
								handleSettingsClick();
							}}
						/>
					)}
					{help && (
						<TooltipButton
							icon="help_outline"
							tooltip="help"
							ariaLabel="help"
							testId="help"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickHelp && onClickHelp(event);
								handleHelpClick();
							}}
						/>
					)}
					{globalNavigation && (
						<TooltipButton
							icon="apps"
							tooltip="Global navigation"
							ariaLabel="global navigation"
							testId="globalNavigation"
							onClickTooltipButton={(event: MouseEvent) => {
								onClickGlobalNavigation && onClickGlobalNavigation(event);
								handleGlobalNavigationClick();
							}}
						/>
					)}
					{username && <AvatarComponent username={username} onClickAvatar={onClickAvatar} />}
				</HeaderSubContainerRight> */}
			</HeaderContainer>
			{/* todo-a11y: dynamic labeling for <aside> via h2 */}
			<DrawerContainer
				activeKeyDrawer={activeKeyDrawer}
				activeKey={activeKey}
				onKeyboardShortcutClick={handleKeyboardShortcutsClick}
				onCloseClick={handleDrawerClose}
			>
				{activeKey === 'keyboardShortcuts' && <ShortcutsPanel />}
				{activeKey === 'settings' && (
					<h2 id="aside-label" className="h1">
						Settings
					</h2>
				)}
				{activeKey === 'help' && (
					<h2 id="aside-label" className="h1">
						Help
					</h2>
				)}
				{activeKey === 'globalNavigation' && <AppSwitcher items={loggedInUser} />}
			</DrawerContainer>
		</Container>
	);
};

export const SubHeaderContainer = (props: any) => {
	const [css]: any = useStyletron();
	const { size = 'default' } = props;
	const _size: any = {
		mini: '35px',
		compact: '45px',
		default: '55px',
		large: '65px',
	};
	return (
		<div
			className={`${css({
				backgroundColor: 'var(--epods--color-bg-heading)',
				borderBottom: '1px solid var(--epods--color-border-light)',
				height: _size[size],
				display: 'flex',
				alignItems: 'center',
			})} ${props.className} `}
		>
			{props.children}
		</div>
	);
};
