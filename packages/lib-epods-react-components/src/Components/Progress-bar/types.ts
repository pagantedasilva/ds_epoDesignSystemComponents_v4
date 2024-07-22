import { ProgressBarProps } from 'baseui/progress-bar';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface SIZE {
	small: 'small';
	large: 'large';
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * Defines the colour of the progress bar
	 */
	barcolor?: string;
	/**
	 * Defines if the component is used for corporate.
	 */
	corporate?: boolean;
	/**
	 * Background value for progress bar (gradients or images can be applied with this prop)
	 */
	progressBackground?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = ProgressBarProps;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
