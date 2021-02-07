import { StandardEngine } from 'styletron-react';
import { ToastProps } from 'baseui/toast';
import { IOpenInterface, SpacingProp } from '../../Utilities/types/SharedProps';


// // Dummy and Smart shared props
export interface ISharedOwnProps {
	engine?: StandardEngine;
	kind?: 'positive' | 'negative' | 'warning' | 'info' | 'neutral' | undefined;
	autohide?: boolean;
	duration?: number | string;
	children?: any;
	name?: string;
	text: string;
	externalLink?: {
		text: string;
		action?: (e?: any) => void;
	};
	link?: {
		text: string;
		url?: string;
		action?: (e?: any) => void;
	};
}

type ISharedExternalProps = ToastProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & IOpenInterface & Omit<ISharedExternalProps, 'kind'>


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
	fit?: 'full-height' | 'full-width';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
