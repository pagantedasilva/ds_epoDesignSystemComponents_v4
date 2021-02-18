import { ButtonGroup } from '../index';
import React, { FC } from 'react';
import { SIZE, SHAPE } from 'baseui/button';
import { MODE } from 'baseui/button-group';
import { CustomKind } from '../types';

/**
 * Use the Button Group Component to combine the triggers for a few related features into one interface element.
 * It supports different tipology of usage, both exclusive selection, where only one of the buttons can remain pressed, and multiple selection,
 * where more than one button can remain pressed.
 */

export interface IPropTypes {
	/**
	 * Buttons within the group
	 */
	children: React.ReactNode;
	/**
	 * Indicates that the button group is disabled
	 */
	disabled?: boolean;
	/**
	 * Update the onClick implementation. Changes keyboard shortcuts and role attributes.
	 */
	mode?: MODE[keyof MODE];
	/**
	 * Function called when any button is clicked.
	 */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>, index: number) => any;
	/**
	 * Defines which buttons are selected
	 */
	selected?: number | number[];
	/**
	 * React key
	 */
	key?: number;
	/**
	 * Defines the shape of the button in the button group.
	 */
	shape?: SHAPE[keyof SHAPE];
	/**
	 * Buttons size
	 */
	size?: SIZE[keyof SIZE];
	/**
	 * Add space to the component
	 */
	spacing?: any; //TODO: review spacing types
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
	 * 	Defines the kind (purpose) of the ButtonGroup.
	 */
	theme?: Exclude<keyof CustomKind, 'minimal'>;
	/**
	 * Sets ariaLabel attribute.
	 */
	ariaLabel?: string;
	/**
	 * Add class attribute to the component
	 */
	className?: string;
}

export const DocButtonGroup: FC<IPropTypes> = props => {
	return <ButtonGroup {...props} />;
};

export default React.memo(ButtonGroup);
