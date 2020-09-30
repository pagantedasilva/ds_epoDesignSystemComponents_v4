import { CheckboxProps } from 'baseui/checkbox';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';

export interface ISmartState {}

export interface IOpenInterface {
	[index: string]: any;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	// Custom props shared between smart and dummy
	literalType?: string;
	disabled?: boolean;
	checked?: boolean | any; // TODO: any for any reasson of compatibility
	onChange?: (e?: Event) => void;
	name?: string;
	checkmarkType?: 'default' | 'toggle' | 'toggle_round' | undefined;
	checkmarkIcon: string;
	checkmarkIconActive: string;
	// Added this props because of the Checkbox HOC
	id?: string;
	key?: number;
	children: ReactNode;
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

type ISharedExternalProps = CheckboxProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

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
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl';
}

// // Types for event handlings
export interface IHandlers {
	// e.g. onChangeHandler: SelectProps['onChange'];
}
