import { StandardEngine } from 'styletron-react';
import { ModalProps } from 'baseui/modal';

export interface ISharedOwnProps {
	// Dummy and Smart shared props
	header?: React.ReactNode;
	icon?: string;
	cancelButton?: string;
	onCancelButton?: (e?: Event) => void;
	primaryButton?: string;
	onPrimaryButton?: (e?: Event) => void;
}

type ISharedExternalProps = ModalProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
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

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
}

// Types for event handlings
export interface IHandlers {
	// e.g. onChangeHandler: SelectProps['onChange'];
}
