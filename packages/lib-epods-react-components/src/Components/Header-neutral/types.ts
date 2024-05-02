import React, { ReactNode } from 'react';

import { ButtonProps } from 'baseui/button';
import { ButtonOverrides } from 'baseui/button';
import { StyleObject } from '../../Themes';
import { PopoverOverrides } from 'baseui/popover';
import { PLACEMENT } from 'baseui/popover';

export type TIconSource = 'SVG' | 'ICON' | 'BASE64';

export interface ProjectData {
	/**
	 * Unique identifier for the project
	 */
	id: string | number;
	/**
	 * Name of the project (Label to be displayed)
	 */
	label: string;
	/**
	 * Icon name or BASE64 string associated with the project
	 */
	icon: string;
	/**
	 * Type of the icon source ('SVG' | 'ICON' | 'BASE64')
	 */
	iconSource: TIconSource;
	/**
	 * URL associated with the project
	 */
	url?: string;
}

export const SIZE = {
	default: 'default',
	compact: 'compact',
};

export interface ISidebarToggle {
	toggleSidebar?: boolean;
	size?: "compact" | "default";
	sidebarToggleClassName?: string;
	onClickSidebarToggle?: (value) => void;
}

export enum ActiveSideCanvas {
	SETTINGS = 'settings',
	HELP = 'help',
	APP_SWITCHER = 'app switcher',
	KS = 'keyboard shortcuts',
	SECOND_WINDOW = '2nd window',
	NONE = 'none'
};

// type TActiveCanvas = Record<ActiveSideCanvas, string>;

export interface IActiveCanvas {
	activeSideCanvas: ActiveSideCanvas
}

export interface IDividerHeader {
	/**
	 * By defult is true. Set false to remove it.
	 */
	hasLeftSpacing?: boolean;
	/**
	 * By defult is true. Set false to remove it.
	 */
	hasRightSpacing?: boolean;
}

export interface IProductLogo {
	size?: "compact" | "default";
	/**
	 * Enable product logo section
	 */
	productLogo?: boolean;
	/**
	 * Product logo classname
	 */
	productLogoClassname?: string;
	/**
	 * Product logo source
	 */
	productLogoSource?: string;
	/**
	 * Render logo as svg 
	 */
	productLogoAsSVG?: React.ReactNode;
}

export interface IUtilityButtonType {
	/**
	 * Label displayed in small devices
	 */
	label: string;
	/**
	 * Type of the utility button (values of ActiveSideCanvas enum)
	 */
	type?: string;
	/**
	 * Icon string to be used
	 */
	icon: string;
	/**
	 * Click event called when icon is clicked
	 * 
	 * @param event 
	 * @returns 
	 */
	onClickCallback?: (event) => void;
	/**
	 * Button is active when a drawer is clicked or it can be return false
	 */
	isActive?: () => boolean;
}

export interface IUtilities {
	/**
	 * Component sizes
	 */
	size?: "compact" | "default";
	/**
	 * Enable app switcher icon
	 */
	enableAppSwitcher?: boolean;
	/**
	 * Callback called when click is trigger on app switcher icon
	 */
	onClickEnableAppSwitcher?: (event) => void;
	/**
	 * Enable settigns icon
	 */
	enableSettings?: boolean;
	/**
	 * Callback called when click is trigger on settings icon
	 */
	onClickEnableSettings?: (event) => void;
	/**
	 * Enable help icon
	 */
	enableHelp?: boolean;
	/**
	 * Callback called when click is trigger on help icon
	 */
	onClickEnableHelp?: (event) => void;
	/**
	 * Enable 2nd window icon
	 */
	enable2ndWindow?: boolean;
	/**
	 * Callback called when click is trigger on 2ndWindow icon
	 */
	onClickEnable2ndWindow?: (event) => void;
	/**
	 * Classname for utility container of the header
	 */
	utilitiesContainerClassName?: string;
	/**
	 * List array of additional icons user might need in header utilities section
	 */
	extraUtilityActions?: IUtilityButtonType[];
}

// Dummy and Smart shared props
interface IHeaderProps {
	/**
	 * Defines the background color of the header
	 */
	backgroundColor?: string;
	/**
	 * Defines the additional class namea of the header
	 */
	className?: string;
	/**
	 * Component sizes
	 */
	size?: "compact" | "default";
	/**
	 * Product name
	 */
	productName?: string;
	/**
	 * Defines left available layout. Left side of Utilities button;
	 */
	leftLayout?: ReactNode;
	/**
	 * Defines right available layout. Left side of Utilities button;
	 */
	rightLayout?: ReactNode;
	/**
	 * Defines the zIndex of the header (e.g. drawer use case)
	 */
	zIndex?: number;
	/**
	 * Enables drag and drop on app switcher / global navigation
	 */
	isAppSwitcherDraggable?: boolean;
	/**
	 * Triggers when app switcher / global navigation changes the state
	 */
	onUserStateChange?: (projectData: ProjectData[]) => any;
	/**
	 * Title displayed in settings drawer container
	 */
	settingsTitle?: string;
	/**
	 * Settings container - ReactNode
	 */
	settingsContainer?: ReactNode;
	/**
	 * Title displayed in help drawer container
	 */
	helpTitle?: string;
	/**
	 * Settings container - ReactNode
	 */
	helpContainer?: ReactNode;
	/**
	 * Title displayed in app switcher drawer container
	 */
	appSwitcherTitle?: string;
}

export type ISharedOwnProps = IHeaderProps & IProductLogo & ISidebarToggle & IUtilities;

type ISharedExternalProps = Omit<ButtonProps, 'shape'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
	Omit<Omit<Omit<Omit<React.ComponentPropsWithRef<'button'>, 'onFocus'>, 'onBlur'>, 'key'>, 'translate'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps { }

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState { }

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps { }

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps { }

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
