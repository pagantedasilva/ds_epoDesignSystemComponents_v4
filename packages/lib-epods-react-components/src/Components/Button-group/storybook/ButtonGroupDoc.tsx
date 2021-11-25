import { ButtonGroup as BaseButtonGroup } from '../index';
import React, { FC } from 'react';
import { SIZE, SHAPE } from 'baseui/button';
import { MODE } from 'baseui/button-group';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Renders component in disabled state
	 */
	disabled?: boolean;
	/**
	 * Updates the onClick implementation. Changes keyboard shortcuts and role attributes.
	 */
	mode?: MODE[keyof MODE];
	/**
	 * Calls a onClick event
	 */
	onClick?: any; //(event: React.MouseEvent<HTMLButtonElement, MouseEvent>, index: number) => any;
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
}

export const ButtonGroup: FC<IPropTypes> = props => {
			return <BaseButtonGroup {...props} />;
		};

export default React.memo(BaseButtonGroup);
