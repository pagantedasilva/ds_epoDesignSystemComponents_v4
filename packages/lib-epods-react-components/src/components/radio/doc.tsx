import React, { useState, useEffect, Component, FC, ReactNode } from 'react';
import PropTypes from 'prop-types';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocRadio: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Radios are used when only one choice may be selected in a series of options.
 */
export class DocRadio extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * A11y properties
	 * Sets the aria-label attribute.
	 */
	'aria-label': string;
	/**
	 * A11y properties
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby': string;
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
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}
