import { StepsProps } from 'primereact/steps';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface ISharedOwnProps {
	/**
	 * Unique identifier for test purposes.
	 */
	testId?: string;
	/**
	 * Defines the variant of the component
	 */
	variant?: 'circle-number' | 'square-number' | 'square-icon';
	/**
	 * Defines the customizable icon
	 */
	defaultIcon?: string;
	defaultLabels?: string;
	/**
	 * Defines the icons and labels of the steps
	 */
	customLabels?: string;
	customIcons?: string;
	itemsIcons?: string[];
	itemsLabels?: string[];
	setActiveIndex?: any
}

export type ISharedProps = StepsProps & ISharedOwnProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps & BaseCustomProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
