import { ReactNode } from 'react';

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

// Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 *  List of dossier numbers
	 */
	dossiers: string[];
	/**
	 * String for input placeholder
	 */
	inputPlaceholder?: string;
	/**
	 * String for icon action (load dossier)
	 */
	actionIcon?: string;
	/**
	 * Alternative mount node
	 */
	popoverMountNode?: any;
	/**
	 * Callback called when list is open
	 */
	onListOpen?: () => void;
	/**
	 *  List placement (placement of baseui/popover )
	 */
	listPlacement?: PLACEMENT[keyof PLACEMENT]; 
	/**
	 * Callback called when user clicks outside
	 */
	onClickOutside?: () => void;
	/**
	 * Button overrides from baseui
	 */
	buttonOverrides?: ButtonOverrides;
	/**
	 * List mount node
	 */
	listMountNode?: any;
	/**
	 * Button classname
	 */
	buttonClassName?: StyleObject;
	/**
	 * Popover overrides from baseui
	 */
	popoverOverrides?: PopoverOverrides;
	/**
	 * Callback called when list is closed
	 */
	onListClose?: () => void;
	/**
	 * Callback called when item list click event is triggered or enter/space key pressed
	 */
	onItemSelect?: (item) => void;
	/**
	 * Callback called when input click event is triggered or enter/space key pressed
	 */
	onInputSelect?: (inputValue) => void;
	/**
	 * Callback called when button click event is triggered
	 */
	onButtonClick?: (inputValue) => void;
	/**
	 * Props send to baseui popover 
	 */
	popoverProps?: any;
	/**
	 * Props send to baseui button 
	 */
	buttonProps?: any;
	/**
	 * allows to un stack on scroll
	 */
	ignoreBoundary?: boolean;
	/**
	 * Arial label for dossiern number input
	 */
	arialLabel?: string;
	/**
	 * Tooltip for action button
	 */
	actionButtonTooltip?: string;
	/**
	 * Header definition. Not shown if it is not set.
	 */
	headerList?: ReactNode;
	/**
	 * Enables the context menu 
	 */
	enableContextMenu?: React.ReactNode;
	/**
	 * Menu items type
	 */
	contextMenuItems?: TContextMenuItems[];
	/**
	 * Error message
	 */
	errorMessage?: string;
	/**
	 * Component sizes
	 */
	size?: "mini" | "compact" | "default";
	/**
	 * The max height of the list
	 */
	maxListHeight?: string;
	/**
	 * Focus on the input when component is loaded
	 */
	autofocus?: boolean;
	/**
	 * Default Value of the input
	 */
	defaultValue?: string;
	/**
	 * Align the error message on the right (by default is left)
	 * Works only error message is displayed
	 */
	isErrorRightAligned?: boolean;
}

export type TContextMenuItems = {
	label: string;
	iconBefore?: string;
	iconAfter?: string;
	disabled?: boolean;
	href?: string;
};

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
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
