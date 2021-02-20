import React, { FC, ReactNode } from 'react';
import { RadioGroup } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * How to position radio buttons in the group.
	 */
	align?: 'horizontal' | 'vertical' | undefined;
	/**
	 * Set to be focused (active) on selectedchecked radio.
	 */
	autoFocus?: boolean;
	/**
	 * Radios within the RadioGroup.
	 */
	children?: ReactNode;
	/**
	 * Disabled all radio group from being changed. To disable some of radios provide disabled flag in each of them.
	 */
	disabled?: boolean;
	/**
	 * Renders all radio group in the error state.
	 */
	error?: boolean;
	/**
	 * String value for the name of RadioGroup, it is used to group buttons. If missed default is random ID string.
	 */
	name?: string;
	/**
	 * Triggered with onBlur event.
	 */
	onBlur?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onChange event.
	 */
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onFocus event.
	 */
	onFocus?: React.FocusEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseEnter event.
	 */
	onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Triggered with onMouseLeave event.
	 */
	onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * Set if the control is required to be checked.
	 */
	required?: boolean;
	/**
	 * Passed to the input element value attribute.
	 */
	value?: string;
	/**
	 * Array of Radio components.
	 */
	items?: { label: string; value: string; description?: string; disabled?: boolean }[];
	/**
	 * Set the key attribute.
	 */
	key?: number;
	/**
	 * Set the ref attribute.
	 */
	ref?: any;
}



export const DocRadioGroup: FC<IPropTypes> = (props) => {
    return (
        <RadioGroup {...props}/>
    )
}

export default React.memo(RadioGroup);