import { MenuProps } from 'baseui/menu';
import { StandardEngine } from 'styletron-react';

/**
 *
 *  Dummy and Smart shared props
 *
 */

// Custom props shared between smart and dummy
export interface ISharedOwnProps {
	items?: { label: string; disabled?: boolean; href?: string }[] | any;
	onItemSelect?: any;
	spacing?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = MenuProps;
type ISharedProps = ISharedOwnProps & ISharedExternalProps;

/**
 *
 * Smart Component types
 *
 */

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// State to be defined and used only inside smart component
// (i.e: to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

/**
 *
 * Dummy Component types
 *
 */
// Props needed only by the dummy component
export interface IDummyOwnProps {
	engine?: StandardEngine;
	theme?: string;
}

/**
 *
 * Types for event handlings
 *
 */
export interface IHandlers {
	// onChangeHandler: MenuProps['onItemSelect'];
}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;
