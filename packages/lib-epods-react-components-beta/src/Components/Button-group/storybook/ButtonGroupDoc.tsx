import { ButtonGroup } from '../index';
import React, { FC } from 'react';
import { SIZE, SHAPE } from 'baseui/button';
import { MODE } from 'baseui/button-group';
import { CustomKind, ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Renders component in disabled state
	 */
	disabled?: boolean;
	/**
	 * Update the onClick implementation. Changes keyboard shortcuts and role attributes.
	 */
	mode?: MODE[keyof MODE];
	/**
	 * Calls a onClick event
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>, index: number) => any;
	/**
	 * Defines which buttons are selected
	 */
	selected?: number | number[];
	/**
	 * Defines the shape of the component
	 */
	shape?: SHAPE[keyof SHAPE];
	/**
	 * Defines the size of the component
	 */
	size?: SIZE[keyof SIZE];
	/**
	 * Sets the id attribute to the root or the main interactive element (if it exists)
	 */
	id?: string;
}

export const DocButtonGroup: FC<IPropTypes> = props => {
	return <ButtonGroup {...props} />;
};

export default React.memo(ButtonGroup);
