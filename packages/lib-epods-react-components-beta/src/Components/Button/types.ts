import { StandardEngine } from 'styletron-react';
import { ButtonProps } from 'baseui/button';
import { baseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

// \node_modules\@types\react\index.d.ts
interface ButtonHTMLAttributes {
	autoFocus?: boolean;
	disabled?: boolean;
	form?: string;
	formAction?: string;
	formEncType?: string;
	formMethod?: string;
	formNoValidate?: boolean;
	formTarget?: string;
	name?: string;
	type?: 'submit' | 'reset' | 'button';
	value?: string | ReadonlyArray<string> | number;
}

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	theme?:  'primary' | 'secondary' | 'tertiary' | 'minimal' | 'bluebrand' | 'tab' | 'toggle';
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
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => any;
	size?: 'compact' | 'default' | 'large';
	type?: 'submit' | 'reset' | 'button';
	shape?: 'default' | 'pill' | 'round' | 'square' | 'last' | 'first';
	for?: 'buttongroups';
	navigationStyle?: boolean;
	role?: string;
	className?: string;
	tabIndex?: string;
	startEnhancer?: ReactNode;
	endEnhancer?: ReactNode;
}

type ISharedExternalProps = ButtonProps; // External libraries props shared between smart and dummy

type ISharedProps =  ISharedOwnProps & baseCustomProps & ButtonHTMLAttributes; //ISharedExternalProps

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
	label?: SVGAnimatedString;
}

// // Types for event handlings
export interface IHandlers {
	// e.g. onChangeHandler: SelectProps['onChange'];
}