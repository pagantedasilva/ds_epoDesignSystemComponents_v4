import React, { ReactNode } from 'react';
import { SelectProps } from 'baseui/select';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';

export declare const SelectHTMLAttributes : {
	readonly form?: string;
}

export const TYPE = {
	select: 'select',
	search: 'search',
};

export declare const SIZE : {
	readonly default: 'default',
	readonly compact: 'compact',
	readonly large: 'large',
};

export declare const Option : {
	id?: string | number;
	label?: React.ReactNode;
	disabled?: boolean;
	clearableValue?: boolean;
	isCreatable?: boolean;
	__optgroup?: string;
	[others: string]: any;
}

export type Value = ReadonlyArray<typeof Option>;
export type OptgroupsT = { __ungrouped: Value; [key: string]: Value };
export type OptionsT = Value | OptgroupsT;

declare const STATE_CHANGE_TYPE : {
	select: 'select';
	remove: 'remove';
	clear: 'clear';
}

export declare const OnChangeParams : {
	value: Value;
	option?: keyof typeof Option;
	type?: keyof typeof STATE_CHANGE_TYPE;
}

declare const TPreset : {
	readonly select: 'select',
	readonly combo: 'combo',
	readonly 'multi-tags': 'multi-tags',
	readonly multi:'multi',
	readonly creatable: 'creatable'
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
	itemBefore?: object;
	/**
	 * End enhancer for the option items.
	 */
	itemAfter?: object;
	/**
	 * Placeholder  when items selected for preset: multi
	 */
	textMultiSummary?: ReactNode;
	/**
	 * Different configurations of the component
	 */
	preset?: keyof typeof TPreset;
	/**
	 * Defines if the control is not editable.
	 */
	readOnly?: boolean;
	/**
	 * Object for adding properties to the dropdown
	 */
	PopoverProps?: object;
	/**
	 * Object for adding properties to the dropdown
	 */
	PopoverBodyProps?: object;

	/**
	 * Add or override styles in the dropdown control container
	 */
	ControlContainerStyle?: object;

	/**
	 * Add or override styles in the dropdown container
	 */
	DropdownContainerStyle?: object;

	/**
	 * Add or override styles in the dropdown
	 */
	DropdownStyle?: object;

	/**
	 * Add or override styles in the icon container
	 */
	IconsContainerStyle?: object;

	/**
	 * A component rendered at the top of the dropdown pop-up
	 */
	dropdownTopElement?: React.JSX.Element;

	/**
	 * A component rendered at the bottom of the dropdown pop-up
	 */
	dropdownBottomElement?: React.JSX.Element;

	/**
	 * A custom method to get a display value for a dropdown option.
	 * Type: ({option}) => option.label
	 */
	getOptionLabel?: ({ option }) => any;
	/**
	 * Disable tooltip of clear icon input
	 */
	disableClearTooltip?: boolean;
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

export interface IDummyOwnProps {
	badge?: boolean;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
