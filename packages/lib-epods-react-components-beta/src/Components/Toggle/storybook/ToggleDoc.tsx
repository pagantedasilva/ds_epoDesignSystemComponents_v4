import React, { FC, ReactNode } from 'react';
import { Toggle } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * If true the component will be focused on the first mount.
	 */
	autoFocus?: boolean;
	/**
	 * Renders component in then checked state.
	 */
	checked?: boolean;
	/**
	 * The React Nodes displayed next to the checkbox.
	 */
	children?: ReactNode;
	/**
	 * Renders component in the disabled state.
	 */
	disabled?: boolean;
	/**
	 * Renders component in the error state.
	 */
	error?: boolean;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: React.Ref<HTMLInputElement>;
	/**
	 * Determines how to position the label relative to the checkbox.
	 * @default left
	 */
	labelPlacement?: 'left' | 'right';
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
	 * Renders component in required state.
	 */
	required?: boolean;
}

export const ToggleDoc: FC<IPropTypes> = props => {
	return <Toggle {...props} />;
};

export default React.memo(Toggle);
