import { ButtonProps } from 'baseui/button';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * It defines the hierarchy/theme of the button.
	 */
	theme?: 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'bluebrand' | 'tab' | 'toggle';
	/**
	 * Button text.
	 */
	text?: string;
	/**
	 * An icon rendered at the start of the button.
	 */
	iconBefore?: string;
	/**
	 * An icon rendered at the end of the button.
	 */
	iconAfter?: string;
	/**
	 * It defines the shape of the button.
	 */
	shape?: 'default' | 'pill' | 'round' | 'square' | 'last' | 'first';
	//for?: 'buttongroups';
	//navigationStyle?: boolean;
}

type ISharedExternalProps = Omit<ButtonProps, 'shape'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps & React.ComponentPropsWithRef<'button'>; //ISharedExternalProps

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
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
