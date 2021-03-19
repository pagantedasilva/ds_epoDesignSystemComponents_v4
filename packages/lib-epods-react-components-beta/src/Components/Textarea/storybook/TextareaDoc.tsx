import React, { FC, ReactNode } from 'react';
import { Textarea } from '../index';

export interface IPropTypes<T> {
	/**
	 * Sets the aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-describedby'?: string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * Perissions
	 */
	allowed?: boolean;
	/**
	 * Perissions
	 */
	displayMode?: 0 | 1;
	/**
	 * Perissions
	 */
	denied?: any;
	/**
	 * Defines if the control is in error state.
	 */
	error?: boolean;
	/**
	 * Defines if the control is in positive state.
	 */
	positive?: boolean;
	/**
	 * Sets the placeholder.
	 */
	placeholder?: string;
	/**
	 * Defines the size (scale) of dropdown menu items. See the Menu component API.
	 */
	size?: 'mini' | 'default' | 'compact' | 'large' | undefined; // SIZE[keyof SIZE];
	/**
	 * Defines if select element is focused on the first mount.
	 */
	autoFocus?: boolean;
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
	 * Id attribute value to be added to the input element and as a label's for attribute value.
	 */
	id?: string;
	/**
	 * A regex that is used to validate the value of the input on form submission.
	 */
	pattern?: string;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: React.Ref<T>;
	/**
	 * Name attribute.
	 */
	name?: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: React.FocusEventHandler<T>;
	/**
	 * Called when input value is changed.
	 */
	onChange?: React.FormEventHandler<T>;
	/**
	 * Called the onKeyDown event triggers.
	 */
	onKeyDown?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onKeyPress event triggers.
	 */
	onKeyPress?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onKeyUp event triggers.
	 */
	onKeyUp?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: React.FocusEventHandler<T>;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
	/**
	 * Input value attribute.
	 */
	value?: string | number;
	resizable?: boolean;
}

export const DocTextarea: FC<IPropTypes<any>> = props => {
	return <Textarea {...props} />;
};

export default React.memo(Textarea);
