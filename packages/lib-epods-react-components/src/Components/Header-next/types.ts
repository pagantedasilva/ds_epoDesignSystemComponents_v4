import { ReactNode } from 'react';

export interface UserData {
	userId: string;
	userName: string;
	allProjects: string[];
	highlightedProjects: string[];
}

// Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * Defines if the corporate EPO logo should be shown
	 */
	epoLogo?: boolean;
	/**
	 * Defines logo source path
	 */
	epoLogoSrcPath?: string;
	/**
	 * Defines logo target URL
	 */
	epoLogoTargetUrl?: string;
	/**
	 * Defines the onClick event for EPO logo
	 */
	onClickEpoLogo?: (event: MouseEvent) => void;
	/**
	 * Defines the Neutral Logo as ReactNode
	 */
	neutralLogo?: ReactNode;
	/**
	 * Defines the brand name as string
	 */
	productName?: string;
	/**
	 * Defines the onClick event for the product name
	 */
	onClickProductName?: (event: MouseEvent) => void;
	/**
	 * Defines if the hamburger menu should be shown
	 */
	hamburgerMenu?: boolean;
	/**
	 * Defines the onClick event for EPO the hamburger menu
	 */
	onHamburgerMenu?: (event: MouseEvent) => void;
	/**
	 * Defines the left side of the brand area (e.g. navigation)
	 */
	leftLayout?: ReactNode;
	/**
	 * Defines the right side of the utilities (e.g. search, action bar, alerts, user profile)
	 */
	rightLayout?: ReactNode;
	/**
	 * Defines if the search should be shown
	 */
	search?: boolean;
	/**
	 * Defines onKeyDown event for search
	 */
	onSearchType?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
	/**
	 * Defines if the search button should be shown
	 */
	searchButton?: boolean;
	/**
	 * Defines the onClick event for the search button
	 */
	onClickSearchButton?: (event: MouseEvent) => void;
	/**
	 * Defines if the connectivity status button should be shown
	 */
	connectivityStatus?: boolean;
	/**
	 * Defines the onClick event for the connectivity status button
	 */
	onClickConnectivityStatus?: (event: MouseEvent) => void;
	/**
	 * Defines if the language selectorshould be shown
	 */
	languageSelector?: boolean;
	/**
	 * Defines the onClick event for the language selector button
	 */
	onClickLanguageSelector?: (event: MouseEvent) => void;
	/**
	 * Defines if the voice command button should be shown
	 */
	voiceCommand?: boolean;
	/**
	 * Defines the onClick event for the voice command button
	 */
	onClickVoiceCommand?: (event: MouseEvent) => void;
	/**
	 * Defines if the theme switcher should be shown
	 */
	themeSwitch?: boolean;
	/**
	 * Defines event for theme switch
	 */
	onThemeSwitch?: (event: MouseEvent) => void;
	/**
	 * Defines if the second window button should be shown
	 */
	secondWindow?: boolean;
	/**
	 * Defines the onClick event for the second window button
	 */
	onClickSecondWindow?: (event: MouseEvent) => void;
	/**
	 * Defines if the keyboard shortcut should be shown
	 */
	keyboardShortcut?: boolean;
	/**
	 * Defines event for keyboard shortcut
	 */
	onClickKeyboardShortcut?: (event: MouseEvent) => void;
	/**
	 * Defines if the settings button should be shown
	 */
	settings?: boolean;
	/**
	 * Defines the onClick event for the settings button
	 */
	onClickSettings?: (event: MouseEvent) => void;
	/**
	 * Defines if the help button should be shown
	 */
	help?: boolean;
	/**
	 * Defines the onClick event for the help button
	 */
	onClickHelp?: (event: MouseEvent) => void;
	/**
	 * Defines if the global navigation button should be shown
	 */
	globalNavigation?: boolean;
	/**
	 * Defines the onClick event for the global navigation button
	 */
	onClickGlobalNavigation?: (event: MouseEvent) => void;
	/**
	 * Defines an array of Utilities
	 */
	customUtilities?: Utility[];
	/**
	 * Defines if the username for the avatar
	 */
	username?: string;
	/**
	 * Defines event for avatar click
	 */
	onClickAvatar?: (event: MouseEvent) => void;
	/**
	 * Defines the zIndex of the header (e.g. drawer use case)
	 */
	zIndex?: number;
	/**
	 * Defines the background color of the header
	 */
	backgroundColor?: string;
	/**
	 * Defines the additional class namea of the header
	 */
	className?: string;
	/**
	 * Defines the id of a logged user
	 */
	loggedInUser?: UserData;
}

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
// export type ISmartProps = ISmartOwnProps;
type ISharedExternalProps = Omit<React.ComponentProps<'header'>, 'ref'>;

// Props to pass and be only used by smart component
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedOwnProps;

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;

// interface IDummyOwnProps = {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}

interface Utility {
	tooltip?: string;
	content: ReactNode;
	shortcut?: string;
}
