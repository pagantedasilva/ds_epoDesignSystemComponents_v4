import { CheckboxProps } from 'baseui/checkbox';
import { StandardEngine } from 'styletron-react';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
	// Custom props shared between smart and dummy
	literalType?: string;
	checked?: boolean;
	onChange?: (e?: Event) => void;
	name?: string;
	id?: string;
	spacing?: SpacingProp;
}

type ISharedExternalProps = CheckboxProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
	isFocused: boolean;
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

// Types for event handlings
export interface IHandlers {}
