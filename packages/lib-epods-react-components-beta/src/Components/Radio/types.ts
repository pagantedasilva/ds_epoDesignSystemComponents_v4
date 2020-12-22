import { RadioProps } from 'baseui/radio';
import { StandardEngine } from 'styletron-react';
import { SpacingProp } from ../../Utilities/types/SharedProps;

export interface IOpenInterface {
	[index: string]: any;
	legend?: string;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	label?: string;
	items?: { label: string; value: string; description?: string; disabled?: boolean }[];
	align?: 'horizontal' | 'vertical' | undefined;
}

type ISharedExternalProps = RadioProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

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
