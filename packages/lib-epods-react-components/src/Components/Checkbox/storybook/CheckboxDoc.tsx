import React, { FC, ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Sets the focus in the element on the first mount
	 */
	autoFocus?: boolean;
	/**
	 * Renders component in checked state
	 */
	checked?: boolean;
	/**
	 * Label for the checkbox
	 */
	children?: React.ReactNode;
	/**
	 * Renders component in disabled state
	 */
	disabled?: boolean;
	/**
	 * Renders component in error state
	 */
	error?: boolean;
	/**
	 * A reference to access an input element
	 */
	inputRef?: React.Ref<HTMLInputElement>; // TODO?: make tests with that
	/**
	 * Renders component in indeterminate state
	 */
	isIndeterminate?: boolean;
	/**
	 * Determines how to position the label relative to the checkbox
	 */
	labelPlacement?: 'right' | 'left';
	/**
	 * Calls an onBlur event
	 */
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Calls an onChange event
	 */
	onChange?: React.FormEventHandler<HTMLInputElement>;
	/**
	 * Calls an onFocus event
	 */
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Calls an onMouseDown event
	 */
	onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Calls an onMouseUp event
	 */
	onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Calls an onMouseEnter event
	 */
	onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Calls an onMouseLeave event
	 */
	onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Renders component in required state
	 */
	required?: boolean;
}

export const Checkbox: FC<IPropTypes> = props => {
	return <BaseCheckbox {...props} />;
};

export default React.memo(Checkbox);
