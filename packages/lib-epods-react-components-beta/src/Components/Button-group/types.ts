import { StandardEngine } from 'styletron-react';
import { ButtonGroupProps } from 'baseui/button-group';
import { SpacingProp } from '../../Utilities/types/SharedProps';

// export const SIZE = {
// 	default: 'default',
// 	compact: 'compact',
// 	large: 'large',
// };

export interface ISmartState {}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	// theme?: 'default' | 'small' | 'large';
	children?: any;
	onClick?: (e?: any, index?: any) => void;
	endEnhancer?: (e?: any) => void;
	ariaLabel?: string;
	className?: string;
	// tooltip?: Record<string, any>;
	isLoading?: boolean;
	isSelected?: boolean;
	disabled?: boolean;
	text?: string;
	iconBefore?: string;
	iconAfter?: string;
	noMargin?: boolean;
	noPadding?: boolean;
	name?: string;
	toolbar?: boolean;
	segmented?: boolean;
	labeled?: boolean;
	navigationStyle?: boolean;
	spacing?: SpacingProp; //TODO: review spacing types
}

type ISharedExternalProps = ButtonGroupProps; // External libraries props shared between smart and dummy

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
	fit?: 'full-height' | 'full-width';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
