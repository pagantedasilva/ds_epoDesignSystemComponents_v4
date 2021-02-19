import React, { FC, ReactNode } from 'react';
import { Toggle } from '../index';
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
	children?: ReactNode;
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
	inputRef?: any;
	/**
	 * Determines how to position the label relative to the checkbox.
	 * @default left
	 */
	labelPlacement?: 'left' | 'right';
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: (e?: any) => void;
	/**
	 * Called when checkbox value is changed.
	 */
	onChange?: (e?: any) => void; //TODO: review event types and remove "any"
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: (e?: any) => void;
	/**
	 * Called when mouseDown triggers.
	 */
	onMouseDown?: (e?: any) => void;
	/**
	 * Called when mouseEnter triggers.
	 */
	onMouseEnter?: (e?: any) => void;
	/**
	 * Called when mouseLeave triggers.
	 */
	onMouseLeave?: (e?: any) => void;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
}

export const ToggleDoc: FC<IPropTypes> = props => {
	return <Toggle {...props} />;
};

export default React.memo(Toggle);
