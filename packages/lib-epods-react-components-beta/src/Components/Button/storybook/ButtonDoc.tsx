import { Button } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * It defines if the select is in a loading (async) state.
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
	 * Called the onClick event triggers.
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => any;
	/**
	 * It indicates that the button is selected.
	 */
	isSelected?: boolean;
	/**
	 * It indicates that the button is disabled.
	 */
	disabled?: boolean;
	/**
	 * It defines the href of the button.
	 */
	href?: string;
	/**
	 * It defines the target of the button.
	 */
	target?: string;
	/**
	 * Content of the button.
	 */
	children?: ReactNode;
	/**
	 * It defines the size of the button.
	 */
	size?: 'compact' | 'default' | 'large';
	/**
	 * It defines the type of the button.
	 */
	type?: 'submit' | 'reset' | 'button';
	/**
	 * A component rendered at the start of the button.
	 */
	startEnhancer?: ReactNode;
	/**
	 * A component rendered at the end of the button.
	 */
	endEnhancer?: ReactNode;
}

export const DocButton: FC<IPropTypes> = props => {
	return <Button {...props} />;
};

export default React.memo(Button);
