import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

/**
 * Buttons provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */
export class DocButton extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		kind: 'primary',
		size: 'default',
		type: 'button',
		isLoading: false,
		isSelected: false,
		disabled: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 *
	 */
	ariaLabel?: string;
	/**
	 * Sets any aria- prefix attribute.
	 */
	'aria-*'?: string;
	/**
	 * Sets any data- prefix attribute.
	 */
	'data-*'?: string;
	/**
	 * Sets the id attribute of the internal input element. Allows for usage with labels.
	 */
	id?: string;
	/**
	 *
	 */
	name?: string;
	/**
	 * Defines if the select is in a loading (async) state.
	 */
	isLoading?: boolean;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: (event: Event) => any;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: (event: Event) => React.FocusEventHandler<HTMLElement>;
	/**
	 *
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => any;
	/**
	 *
	 */
	isSelected?: boolean;
	/**
	 *
	 */
	disabled?: boolean;
	/**
	 *
	 */
	text?: string;
	/**
	 *
	 */
	iconBefore?: string;
	/**
	 *
	 */
	iconAfter?: string;
	/**
	 *
	 */
	href?: string;
	/**
	 *
	 */
	target?: string;
	/**
	 *
	 */
	children?: React.ReactNode;
	/**
	 *
	 */
	kind?: 'primary' | 'secundary' | 'tertiary' | 'minimal' | 'bluebrand';
	/**
	 *
	 */
	size?: 'compact' | 'default' | 'large';
	/**
	 *
	 */
	type?: 'submit' | 'reset' | 'button';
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

export default DocButton;
