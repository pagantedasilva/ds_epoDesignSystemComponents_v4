import React, { FC, ReactNode } from 'react';
import { Checkbox } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * If true the component will be focused on the first mount.
	 */
	autoFocus?: boolean;
	/**
	 * Renders component in checked state.
	 */
	checked?: boolean;
	/**
	 * The React Nodes displayed next to the checkbox.
	 */
	children?:React.ReactNode;
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * Renders component in error state.
	 */
	error?: boolean;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: React.Ref<HTMLInputElement>; // TODO?: make tests with that
	/**
	 * Indicates indeterminate state for the checkmark. Checked property is ignored.
	 */
	isIndeterminate?: boolean;
	/**
	 * Determines how to position the label relative to the checkbox.
	 */
	labelPlacement?: 'right' | 'left';
	/**
	 * Triggered with onBlur event.
	 */
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onChange event.
	 */
	onChange?: React.FormEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onFocus event.
	 */
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseDown event.
	 */
	onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseUp event.
	 */
	onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseEnter event.
	 */
	onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseLeave event.
	 */
	onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Adds required property to control the element.
	 */
	required?: boolean;

}


export const DocCheckbox: FC<IPropTypes> = (props) => {
    return (
        <Checkbox {...props}/>
    )
}

export default React.memo(Checkbox);