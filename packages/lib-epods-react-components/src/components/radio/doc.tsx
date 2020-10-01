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
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}
