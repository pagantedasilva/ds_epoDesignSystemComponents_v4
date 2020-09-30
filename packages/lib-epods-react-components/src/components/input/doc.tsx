import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * An input enables a person to type in text information.
 */
export class DocInput extends Component<IInputPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

export interface IInputPropTypes {
	/**
	 * Defines styles for inputs that are grouped with other controls.
	 */
	// adjoined?: enum;
	/**
	 * Sets aria-describedby attribute.
	 */
	'aria-describedby'?: string;
	/**
	 * Sets aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * Sets aria-labelledby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * Determines if browser should provide value suggestions.
	 */
	autoComplete?: string;
	/**
	 * If true the input will be focused on the first mount.
	 */
	autoFocus?: boolean;
	/**
	 * If true, clears the input when the Escape button is pressed with the input focused.
	 */
	clearOnEscape?: boolean;
	/**
	 * If true, adds a clear value icon button to the end of the input container.
	 */
	clearable?: boolean;
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * An input helper rendered after and attached to the input field.
	 */
	//endEnhancer?: function;
	iconAfter?: string;
	/**
	 * Renders component in error state.
	 */
	error?: boolean;
	/**
	 * Id attribute value to be added to the input element and as a label's for attribute value.
	 */
	id?: string;
	/**
	 * A hint as to the type of data that might be entered by the user while editing the element or its contents.
	 */
	inputMode?: string;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: any;
	/**
	 * max value when used as input type=number
	 */
	max?: string;
	/**
	 * max number of characters accepted in the input element
	 */
	maxLength?: number;
	/**
	 * min value when used as input type=number
	 */
	min?: string;
	/**
	 * Name attribute.
	 */
	name?: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: (event: Event) => any;
	/**
	 * Called when input value is changed.
	 */
	onChange?: (event: Event) => any;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: (event: Event) => any;
	/**
	 * Called the onKeyDown event triggers.
	 */
	onKeyDown?: (event: Event) => any;
	/**
	 * Called the onKeyPress event triggers.
	 */
	onKeyPress?: (event: Event) => any;
	/**
	 * Called the onKeyUp event triggers.
	 */
	onKeyUp?: (event: Event) => any;
	/**
	 * A regex that is used to validate the value of the input on form submission.
	 */
	pattern?: string;
	/**
	 * Input's placeholder.
	 */
	placeholder?: string;
	/**
	 * Renders component in positive state.
	 */
	positive?: boolean;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
	/**
	 * Renders component in provided size.
	 */
	size?: 'small' | 'default' | 'large';
	/**
	 * An input helper rendered before and attached to the input field.
	 */
	//startEnhancer?: function;
	iconBefore?: string;
	/**
	 * Input type attribute.
	 */
	type?: string;
	/**
	 * Input value attribute.
	 */
	value?: string;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}
