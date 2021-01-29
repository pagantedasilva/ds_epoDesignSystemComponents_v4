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
	 * If true the component will be focused on the first mount.
	 */
	autoFocus: boolean;
	/**
	 * Renders component in checked state.
	 */
	checked: boolean;
	/**
	 * The React Nodes displayed next to the checkbox.
	 */
	children: ReactNode;
	/**
	 * Renders component in disabled state.
	 */
	disabled: boolean;
	/**
	 * Renders component in error state.
	 */
	error: boolean;
	/**
	 * A ref to access an input element.
	 */
	inputRef: any; // TODO: make tests with that
	/**
	 * Indicates indeterminate state for the checkmark. Checked property is ignored.
	 */
	isIndeterminate: boolean;
	/**
	 * Determines how to position the label relative to the checkbox.
	 */
	labelPlacement: 'left' | 'right';
	/**
	 * Name attribute.
	 */
	name: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur: (e?: Event) => void;
	/**
	 * Called when checkbox value is changed.
	 */
	onChange: (e?: Event) => void;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus: (e?: Event) => void;
	/**
	 * Called when mouseDown triggers.
	 */
	onMouseDown: (e?: Event) => void;
	/**
	 * Called when mouseEnter triggers.
	 */
	onMouseEnter: (e?: Event) => void;
	/**
	 * Called when mouseLeave triggers.
	 */
	onMouseLeave: (e?: Event) => void;
	/**
	 * Renders component in required state.
	 */
	required: boolean;
	/**
	 * Title attribute.
	 */
	title: string;
	/**
	 * Add space to the component
	 */
	spacing?: SpacingProp;
	ariaLabel: string;
}

export const ToggleDoc: FC<IPropTypes> = props => {
	return <Toggle {...props} />;
};

export default React.memo(Toggle);
