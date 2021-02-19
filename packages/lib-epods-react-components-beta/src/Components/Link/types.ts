import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';

export interface INavLink {
	to: string;
	label: string;
	exact?: boolean;
	strict?: boolean;
	activeStyle?: {};
	activeClassName?: string;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	label?: string;
	iconBefore?: string;
	iconAfter?: string;
	url?: string;
	children?: React.ReactNode;
	tooltip?: object;
	onClick?: (e: Event, children?: ReactNode) => void;
	id?: string;
	name?: string;
	htmlFor?: string;
	collapsed?: boolean;
	navLink?: INavLink;
	key?: number;
	tabIndex?: number;
	title?: string;
	className?: string;
	tabindex?: string;

	//TODO: this property is not defined as a variant, remove?
	bold?: boolean;

	//TODO: we are using these properties? are not working...
	removeUnderline?: boolean;

	//REVIEW: type for var colors
	iconColor?: string;
	target?: string;
	disabled?: boolean;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

// type ISharedProps = ISharedOwnProps & ISharedExternalProps;
type ISharedProps = ISharedOwnProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
