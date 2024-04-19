import React, { ReactNode } from 'react';

import { ButtonProps } from 'baseui/button';
import { ButtonOverrides } from 'baseui/button';
import { StyleObject } from '../../Themes';
import { PopoverOverrides } from 'baseui/popover';
import { PLACEMENT } from 'baseui/popover';

export const SIZE = {
	default: 'default',
	mini: 'mini',
	compact: 'compact',
};

export interface ISidebarToggle {
	toggleSidebar?: boolean;
	size?: "compact" | "default";
	sidebarToggleClassName?: string;
	onClickSidebarToggle?: (value) => void;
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
