import React, { FC, ReactNode } from 'react';
import { Input } from '../index';

/**
 * An input enables a person to type in text information.
 */
export interface IPropTypes {
	/**
	 * Input value attribute.
	 */
	value?:  string | number;
	/**
	 * If true, adds a clear value icon button to the end of the input container.
	 */
	clearable?: boolean;
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * Renders component in readonly state.
	 */
	readonly?: boolean;
	/**
	 * An input helper rendered after and attached to the input field.
	 */
	size?: "default" | "large" | "compact";
	/**
	 * An input helper rendered before and attached to the input field.
	 */
	iconBefore?: string;
	/**
	 * Input type attribute.
	 */
	iconAfter?: string;
	/**
	 * Input's placeholder.
	 */
	placeholder?: string;
	/**
	 * Renders component in positive state.
	 */
	positive?: boolean;
	/**
	 * Renders component in error state.
	 */
	error?: boolean;
	/**
	 * Renders component in provided size.
	 */
	type?: string;
	/**
	 * If true, clears the input when the Escape button is pressed with the input focused.
	 */
	clearOnEscape?: boolean;
	/**
	 * A hint as to the type of data that might be entered by the user while editing the element or its contents.
	 */
	inputMode?: string;
	/**
	 * A regex that is used to validate the value of the input on form submission.
	 */
	pattern?: string;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
	/**
	 * Determines if browser should provide value suggestions.
	 */
	autoComplete?: string;
	/**
	 * If true the input will be focused on the first mount.
	 */
	autoFocus?: boolean;
	/**
	 * max value when used as input type=number
	 */
	max?: number;
	/**
	 * max number of characters accepted in the input element
	 */
	maxLength?: number;
	/**
	 * min value when used as input type=number
	 */
	min?: number;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Called when input value is changed.
	 */
	onChange?: React.FormEventHandler<HTMLInputElement>;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Called the onKeyDown event triggers.
	 */
	onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
	/**
	 * Called the onKeyPress event triggers.
	 */
	onKeyPress?: React.KeyboardEventHandler<HTMLInputElement>;
	/**
	 * Called the onKeyUp event triggers.
	 */
	onKeyUp?: React.KeyboardEventHandler<HTMLInputElement>;
	/**
	 * Id attribute value to be added to the input element and as a label's for attribute value.
	 */
	id?: string;
	/**
	 * Name attribute.
	 */
	name?: string;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: any;
	/**
	 * Add the tabindex attribute to the component
	 */
	
	tabIndex?: number;
	/**
	 * Add class attribute to the component
	 */
	className?: string;
	/**
	 * Sets aria-errormessage attribute.
	 */
	'aria-errormessage'?: string;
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
}


export const DocInput: FC<IPropTypes> = (props) => {
    return (
        <Input {...props}/>
    )
}

export default React.memo(Input);