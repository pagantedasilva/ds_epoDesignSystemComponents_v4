import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface IItem {
	name?: string;
	label?: string;
	url?: string;
	icon?: string;
	action?: (e?: any) => void;
	tooltip?: string;
	itemsGroup?: IItem[] | undefined;
	/**
	 * allowed: define whether there are permissions to see a view
	 */
	allowed?: boolean;
	/**
	 * denied: to display component when allowed is false
	 */
	denied?: any;
	/**
	 * displayMode: 0 or 1
	 */
	displayMode?: number;
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	// Custom props shared between smart and dummy
	items: IItem[] | undefined;
	bottomItems?: IItem[] | undefined;
	children?: ReactNode;
	title?: string;
	name?: string;
	isExpanded?: boolean;
	alignItems?: string;
	collapseButton?: boolean;
	scrollable?: boolean;
	itemSelected?: string;
	onExpand?: (expand: boolean) => void;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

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

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {
	fit?: 'full-height' | 'full-width';
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
