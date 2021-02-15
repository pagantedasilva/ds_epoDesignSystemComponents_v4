import { StandardEngine } from 'styletron-react';
import { BreadcrumbsProps } from 'baseui/breadcrumbs';

export interface ISmartState {}

export interface IItems {
	home?: string;
	label: string;
	ellipsis?: boolean;
	url?: string;
	allowed?: boolean;
	displayMode?: number;
	denied?: any;
	navLink?: any;
}
// // Dummy and Smart shared props
export interface ISharedOwnProps {
	items?: IItems[];
	name?: string;
	collapse?: boolean;
	collapseItems?: number;
	className?: string;
}

type ISharedExternalProps = BreadcrumbsProps; // External libraries props shared between smart and dummy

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
	fit?: 'full-height' | 'full-width';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
