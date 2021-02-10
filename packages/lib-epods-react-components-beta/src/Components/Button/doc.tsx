import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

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
	kind?: 'primary' | 'secundary' | 'tertiary' | 'minimal' | 'bluebrand' | 'outline';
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

export default DocButton;
