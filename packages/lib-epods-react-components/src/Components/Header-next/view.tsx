import React, { useState } from 'react';
import { Container } from '../../Lib/Container';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { headerRootStyles } from './styles';
import { IDummyProps } from './types';
import LeftContainer from './components/LeftContainer';
import RightContainer from './components/RightContainer';

const HeaderContainer = ({ className, children, backgroundColor, zIndex, size = 'default', ...rest }: IDummyProps) => {
	const [css]: any = useStyletron();

	let cssClass = css(headerRootStyles({ backgroundColor, zIndex, size }));
	if (className) {
		cssClass = css(headerRootStyles({ backgroundColor, zIndex, size })) + ' ' + className;
	}

	return (
		<header data-epo={`epo-header-${meta.version}`} className={cssClass} {...rest}>
			{children}
		</header>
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
		isAppSwitcherDraggable,
		onClickSearchButton,
		onClickConnectivityStatus,
		onClickSecondWindow,
		onClickHelp,
		onClickGlobalNavigation,
		onUserStateChange,
		customUtilities,
		username,
		onClickAvatar,
		onClickLanguageSelector,
		onClickSettings,
		backgroundColor = 'var(--epods--color-bg)',
		loggedInUser,
		reposiveWidth,
		...rest
	} = props;

	// TODO: After defining behavior the initial state will most likely be an input (REVIEW)
	const defaultConfig = {
		keyboardShortcuts: false,
		settings: false,
		help: false,
		globalNavigation: false,
	};

	const [containerWidth, setContainerWidth] = useState(3000);

	return (
		<Container
			definition={[]}
			onChange={(_vars: any, _size: any) => {
				setContainerWidth(_size);
			}}
		>
			<HeaderContainer backgroundColor={backgroundColor} {...rest}>
				<LeftContainer
					leftLayout={leftLayout}
					hamburgerMenu={hamburgerMenu}
					epoLogo={epoLogo}
					neutralLogo={neutralLogo}
					reposiveWidth={reposiveWidth}
					containerWidth={containerWidth}
					productName={productName}
					onHamburgerMenu={onHamburgerMenu}
					onClickEpoLogo={onClickEpoLogo}
					epoLogoSrcPath={epoLogoSrcPath}
					epoLogoTargetUrl={epoLogoTargetUrl}
					onClickProductName={onClickProductName}
				/>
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
					isAppSwitcherDraggable={isAppSwitcherDraggable}
				/>
			</HeaderContainer>
		</Container>
	);
};
