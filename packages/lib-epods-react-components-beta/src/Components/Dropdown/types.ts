import { SelectProps } from 'baseui/select';
import { ReactNode } from 'react';
import { StandardEngine } from 'styletron-react';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

export interface ISmartState {
	value?: SelectProps['value'];
	searchText?: string;
	isValidFormat?: boolean;
	isBlurred?: boolean;
	isFocused?: boolean;
	isDirty?: boolean;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	icon?: string;
	iconButton?: string;
	itemBefore?: any;
	itemAfter?: any;
	textMultiSummary?: ReactNode;
	preset?: 'select' | 'combo' | 'multi-tags' | 'multi' | 'creatable';
	badge?: boolean;
	name?: string;
	tabIndex?: number;
	className?: any;
	readonly?: boolean;
	// Custom props shared between smart and dummy
}

type ISharedExternalProps = SelectProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
