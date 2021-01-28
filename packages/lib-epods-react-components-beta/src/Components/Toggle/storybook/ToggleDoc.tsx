import React, { FC, ReactNode } from 'react';
import { Toggle } from '../index';
import { SpacingProp } from '../../../Utilities/types/SharedProps';

/**
 * Toggle allows users to make a choice between two states. 
When the user actions the Toogle, it will trigger the state change. If you need a submit operation before triggering the action, use Checkboxes instead.
If you need to switch between 2 different options (i.e.; grid display or list  display), use a button group instead. 
 */
export interface IPropTypes {
	/**
	 * Aria-label attribute
	 */
	ariaLabel?: string;
	/**
	 * Aria-labelled-by attribute
	 */
	ariaLabelledBy?: string;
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
	 * Id attribute
	 */
	id?: string;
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
	 * Name attribute.
	 */
	name?: string;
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
	/**
	 * Title attribute.
	 */
	title?: string;
	/**
	 * Add space to the component
	 */
	spacing?: any; //TODO: review the SpacingProp interface and typing
}

export const ToggleDoc: FC<IPropTypes> = props => {
	return <Toggle {...props} />;
};

export default React.memo(Toggle);
