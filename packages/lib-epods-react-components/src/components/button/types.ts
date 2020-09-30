import { StandardEngine } from 'styletron-react';
import { ButtonProps } from 'baseui/button';

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

export interface IOpenInterface {
	[index: string]: any;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	theme?: string;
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
	href?: string;
	target?: string;
	children?: React.ReactNode;
	kind?: 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'bluebrand' | 'tab';
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => any;
	// shape?: SHAPE[keyof SHAPE];
	size?: 'compact' | 'default' | 'large';
	type?: 'submit' | 'reset' | 'button';
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

type ISharedExternalProps = ButtonProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps; // & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartState {}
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
	fit?: 'full-height' | 'full-width';
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}

// // Types for event handlings
export interface IHandlers {
	// e.g. onChangeHandler: SelectProps['onChange'];
}
