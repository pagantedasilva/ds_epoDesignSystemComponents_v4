import { StandardEngine } from 'styletron-react';
import { ToastProps } from 'baseui/toast';

export interface IOpenInterface {
	[index: string]: any;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	kind?: string | undefined;
	text: string;
	duration?: number | string;
	autohide?: boolean;
	link?: {
		text?: string;
		url?: string;
		action?: (e?: any) => void;
	};
	name?: string;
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

type ISharedExternalProps = ToastProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnState {
	// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
}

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
