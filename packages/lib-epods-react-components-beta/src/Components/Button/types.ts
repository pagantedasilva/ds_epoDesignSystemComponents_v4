import { StandardEngine } from 'styletron-react';
import { ButtonProps } from 'baseui/button';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

// \node_modules\@types\react\index.d.ts
interface ButtonHTMLAttributes {
	/**
	 * It sets the autoFocus attribute.
	 */
	autoFocus?: boolean;
	/**
	 * It sets the disabled attribute.
	 */
	disabled?: boolean;
	/**
	 * It sets the form attribute.
	 */
	form?: string;
	/**
	 * It sets the formAction attribute.
	 */
	formAction?: string;
	/**
	 * It sets the formEncType attribute.
	 */
	formEncType?: string;
	/**
	 * It sets the formMethod attribute.
	 */
	formMethod?: string;
	/**
	 * It sets the formNoValidate attribute.
	 */
	formNoValidate?: boolean;
	/**
	 * It sets the formTarget attribute.
	 */
	formTarget?: string;
	/**
	 * It sets the name attribute.
	 */
	name?: string;
	/**
	 * It sets the type attribute.
	 */
	type?: 'submit' | 'reset' | 'button';
	/**
	 * It sets the value attribute.
	 */
	value?: string | ReadonlyArray<string> | number;
}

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
