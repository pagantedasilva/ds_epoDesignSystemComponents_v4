import { DrawerProps } from 'baseui/drawer';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Title on the top
	 */
	maintitle?: ReactNode;
	/**
	 * Subtitle on the top
	 */
	subtitle?: ReactNode;
	/**
	 * Adds a margin on the top, for the content and the close button
	 */
	offset?: string;
	/**
	 * Sets the z-index attribute
	 */
	zIndex?: number;
	/**
	 * Remove paddings for full width content like navigation lists
	 */
	noLateralMargins?: boolean;
	/**
	 * Makes the drawer detachable from where it appears initially fixed.
	 */
	dettachable?: boolean;
	/**
	 * Disable tooltip of clear input
	 */
	disableClearTooltip?: boolean;
	/**
	 * Defines if the focus can move out of the drawer
	 */
	focusLock?: boolean;
}

type ISharedExternalProps = DrawerProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;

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
interface ISmartOwnState {}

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
