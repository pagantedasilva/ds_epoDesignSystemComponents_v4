import { Button } from '../index';
import React, { FC, ReactNode } from 'react';

/**
 * Buttons provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {
	/**
	 *
	 */
	theme?: 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'bluebrand' | 'tab' | 'toggle';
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
	children?: ReactNode;
	/**
	 *
	 */
	size?: 'compact' | 'default' | 'large';
	/**
	 *
	 */
	shape?: 'default' | 'pill' | 'round' | 'square' | 'last' | 'first';
	/**
	 *
	 */
	type?: 'submit' | 'reset' | 'button';
	/**
	 *
	 */
	role?: string;
	/**
	 * Add class attribute to the component
	 */
	className?: string;
	/**
	 * 
	 */
	tabIndex?: string;
	startEnhancer?: ReactNode;
	endEnhancer?: ReactNode;
	autoFocus?: boolean;
	form?: string;
	formAction?: string;
	formEncType?: string;
	formMethod?: string;
	formNoValidate?: boolean;
	formTarget?: string;
	value?: string | ReadonlyArray<string> | number;
}

export const DocButton: FC<IPropTypes> = props => {
	return <Button {...props} />;
};

export default React.memo(Button);
