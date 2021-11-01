import { Button as BaseButton } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Defines if the select is in a loading (async) state
	 */
	isLoading?: boolean;
	/**
	 * Calls an onBlur event
	 */
	onBlur?: (event: Event) => any;
	/**
	 * Calls an onFocus event
	 */
	onFocus?: (event: Event) => React.FocusEventHandler<HTMLElement>;
	/**
	 * Calls an onClick event
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => any;
	/**
	 * Renders component in selected state
	 */
	isSelected?: boolean;
	/**
	 * Renders component in disabled state
	 */
	disabled?: boolean;
	/**
	 * Sets the href attribute
	 */
	href?: string;
	/**
	 * Sets the target attribute
	 */
	target?: string;
	/**
	 * Content of the button
	 */
	children?: ReactNode;
	/**
	 * Defines the size of the component
	 */
	size?: 'compact' | 'default' | 'large' | 'mini';
	/**
	 * Defines the type of the component
	 */
	type?: 'submit' | 'reset' | 'button';
	/**
	 * A component rendered at the start of the button
	 */
	startEnhancer?: ReactNode;
	/**
	 * A component rendered at the end of the button
	 */
	endEnhancer?: ReactNode;
}

export const Button: FC<IPropTypes> = props => {
	// @ts-ignore
	return <BaseButton {...props} />;
};

export default React.memo(BaseButton);
