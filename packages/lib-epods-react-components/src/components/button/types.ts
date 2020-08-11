import { StandardEngine } from 'styletron-react';
import { ButtonProps } from 'baseui/button';

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};


// // Dummy and Smart shared props
interface ISharedOwnProps {
	theme?: string;
	children?: any;
	endEnhancer?: (e?: any) => void;
	ariaLabel?: string;
	isLoading?: boolean;
	isSelected?: boolean;
	disabled?: boolean;
	text?: string;
	iconBefore?: string;
	iconAfter?: string;
	noMargin?: boolean;
	noPadding?: boolean;
	name?: string;
}

type ISharedExternalProps = ButtonProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartState {}
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?:
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto';
}

// // Types for event handlings
export interface IHandlers {
	// e.g. onChangeHandler: SelectProps['onChange'];
}
