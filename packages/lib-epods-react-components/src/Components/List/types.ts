import { MenuProps } from 'baseui/menu';
import { String } from 'lodash';
import React from 'react';
import { StandardEngine } from 'styletron-react';

export type TItem = {
	id?: number | string;
	label: string;
	disabled?: boolean;
	icon?: React.ReactNode | boolean;
	checked?: boolean;
	custom?: any; // forced to any
};

export type ItemT = TItem;
export type ArrayItemsT = ItemT[];
export type GroupedItemsT = {
	__ungrouped: ArrayItemsT;
	[key: string]: ArrayItemsT;
};
export type ItemsT = ArrayItemsT | GroupedItemsT;

/**
 *
 *  Dummy and Smart shared props
 *
 */
// Custom props shared between smart and dummy
export interface ISharedOwnProps {
	/**
	 * Defines the variant of the component
	 */
	theme?: 'primary' | 'secondary' | 'tertiary' | 'toggle';
	items?: ItemsT;
	onItemSelect?: (item: any) => void;
	styleListContainer?: object;
	multiselect?: boolean;
	disabled?: boolean;
	hideFocusRing?: boolean;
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
// (i.e., to calculate other internal states and/or dummy props)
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
	onItemSelect?: (item: TItem) => void;
}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;
