import { RadioGroupProps } from 'baseui/radio';
import { StandardEngine } from 'styletron-react';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export type IItemType = { 
	label: string; 
	value: string; 
	description?: string; 
	disabled?: boolean 
};

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	items?: IItemType[];
	align?: 'horizontal' | 'vertical' | undefined;
	legend?: string;
	className?: string;
	id?: string;
	key?: number;
	ref?: any;
}

type ISharedExternalProps = RadioGroupProps; // External libraries props shared between smart and dummy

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
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
