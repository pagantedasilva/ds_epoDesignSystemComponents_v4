import { TextareaProps } from 'baseui/textarea';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const SIZE: {
	readonly default: 'default';
	readonly large: 'large';
	readonly compact: 'compact';
	readonly mini: 'mini';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Allows resize the component
	 */
	resizable?: boolean;
	/**
	 * Renders component in readonly state
	 */
	readOnly?: boolean;
	/**
	 * Defines the size of the component
	 */
	size?: keyof typeof SIZE;
	/**
	 * Renders component in warning state
	 */
	warning?: boolean;
	/**
	 * Set the phantom input kind
	 */
	phantom?: boolean;
	/**
	 * Disable tooltip of clear input
	 */
	disableClearTooltip?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = TextareaProps;

type ISharedProps = ISharedOwnProps &
	BaseCustomProps &
	BaseCustomFormProps &
	Omit<React.ComponentProps<'textarea'>, 'ref' | 'mode' | 'inputMode'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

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
