import { AccordionProps, StatefulPanelProps } from 'baseui/accordion';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export interface ISmartState {}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	engine?: StandardEngine;
	title?: any;
	expanded?: boolean;
	children?: ReactNode;
	action?: string;
	onAction?: (e?: Event) => void;
	className?: string;
	id?: string;
}

type ISharedExternalProps = StatefulPanelProps //AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps & SpacingProp;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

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
