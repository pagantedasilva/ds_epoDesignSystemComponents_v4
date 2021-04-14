import { SelectProps } from 'baseui/select';
import { ReactNode } from 'react';
import { StandardEngine } from 'styletron-react';
import { BaseCustomFormProps, SpacingProp } from '../../Utilities/types/SharedProps';

export interface SelectHTMLAttributes {
	form?: string;
}

export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

export interface Option {
	readonly id?: string | number;
	readonly label?: React.ReactNode;
	readonly disabled?: boolean;
	readonly clearableValue?: boolean;
	readonly isCreatable?: boolean;
	readonly __optgroup?: string;
	[others: string]: any;
}

export type Value = ReadonlyArray<Option>;
export type OptgroupsT = { __ungrouped: Value; [key: string]: Value };
export type OptionsT = Value | OptgroupsT;

interface STATE_CHANGE_TYPE {
	select: 'select';
	remove: 'remove';
	clear: 'clear';
}

export interface OnChangeParams {
	value: Value;
	option?: Option;
	type?: STATE_CHANGE_TYPE[keyof STATE_CHANGE_TYPE];
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * An icon rendered at the start of the select in search mode
	 */
	icon?: string;
	/**
	 * A component rendered at the start of the options
	 */
	itemBefore?: any;
	/**
	 * A component rendered at the end of the options
	 */
	itemAfter?: any;
	/**
	 * Special placeholder for the preset multi when the value is not empty
	 */
	textMultiSummary?: ReactNode;
	/**
	 * Configuration for the dropdown
	 */
	preset?: 'select' | 'combo' | 'multi-tags' | 'multi' | 'creatable';
	/**
	 * Renders component in readonly state
	 */
	readonly?: boolean;
	/**
	 * Object for adding properties to the dropdown
	 */
	'popover-props'?: object;
}

type ISharedExternalProps = SelectProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomFormProps;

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
	badge?: boolean;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
