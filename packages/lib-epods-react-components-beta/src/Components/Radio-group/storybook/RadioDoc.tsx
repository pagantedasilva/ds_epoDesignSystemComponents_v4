import React, { FC, ReactNode } from 'react';
import { RadioGroup } from '../index';

/**
 * Radios are used when only one choice may be selected in a series of options.
 */
export interface IPropTypes {
	/**
	 * A11y properties
	 * Sets the aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * A11y properties
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * How to position radio buttons in the group.
	 */

	align?: 'horizontal' | 'vertical' | undefined;
	/**
	 * Set to be focused (active) on selectedchecked radio.
	 */

	autoFocus?: boolean;
	/**
	 * Radios within the RadioGroup
	 */

	children?: ReactNode;
	/**
	 * Disabled all radio group from being changed. To disable some of radios provide disabled flag in each of them.
	 */

	disabled?: boolean;
	/**
	 * Sets radio group into error state.
	 */

	error?: boolean;
	/**
	 * String value for the name of RadioGroup, it is used to group buttons. If missed default is random ID string.
	 */

	name?: string;
	/**
	 * Called the onBlur event triggers.
	 */

	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Handler for change events on trigger element.
	 */

	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/**
	 * Called the onFocus event triggers.
	 */

	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Called when mouseEnter triggers.
	 */

	onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Called when mouseLeave triggers.
	 */

	onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Experimental onMouseDown event
	 */
	onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Experimental onMouseUp event
	 */
	onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Experimental labelPlacement
	 */
	// labelPlacement?: 'top' | 'right' | 'bottom' | 'left';
	/**
	 * Set if the control is required to be checked.
	 */

	required?: boolean;
	/**
	 * Passed to the input element value attribute
	 */

	value?: string;
	/**
	 * 
	 */
	
	items?: { label: string; value: string; description?: string; disabled?: boolean }[];
	className?: string;
	id?: string;
	key?: number;
	ref?: any;




	'aria-describedby'?: string;
	'aria-errormessage'?: string;

	isError?: boolean;

	labelPlacement?: 'top' | 'right' | 'bottom' | 'left';
}



export const DocRadioGroup: FC<IPropTypes> = (props) => {
    return (
        <RadioGroup {...props}/>
    )
}

export default React.memo(RadioGroup);