import { StandardEngine } from 'styletron-react';
import { DatepickerProps } from 'baseui/datepicker';
import { SpacingProp } from ../../Utilities/types/SharedProps;

export interface IOpenInterface {
	[index: string]: any;
}

export interface ISmartState {}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	required?: boolean;
	HtmlRef?: string;
	HtmlKey?: string;
	id?: string;
	className?: string;
	name?: string;
}

type ISharedExternalProps = DatepickerProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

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
