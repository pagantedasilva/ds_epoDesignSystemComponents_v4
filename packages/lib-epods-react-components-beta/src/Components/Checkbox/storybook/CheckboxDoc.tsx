import React, { FC, ReactNode } from 'react';
import { Checkbox } from '../index';

/**
 * Checkboxes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.
 */
export interface IPropTypes {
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
	 * Name attribute.
	 */
	name?: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Called when checkbox value is changed.
	 */
	onChange?: React.FormEventHandler<HTMLInputElement>;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Called when mouseDown triggers.
	 */
	onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Called when mouseEnter triggers.
	 */
	onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Called when mouseLeave triggers.
	 */
	onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
	/**
	 * Title attribute.
	 */
	title?: string;
	className?: string;
 
	checkmarkIcon?: string;
	checkmarkIconActive?: string;
	id?: string;
	key?: number;
	description?:React.ReactNode;
	'aria-attrs'?: string;
	'data-attrs'?: string;
	/**
	 * Called when mouseUp triggers.
	 */
	onMouseUp?: React.MouseEventHandler<HTMLInputElement>;

}


export const DocCheckbox: FC<IPropTypes> = (props) => {
    return (
        <Checkbox {...props}/>
    )
}

export default React.memo(Checkbox);