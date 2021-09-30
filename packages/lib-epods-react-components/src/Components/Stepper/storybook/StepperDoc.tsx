import React, { FC } from 'react';
import { MenuItem } from 'primereact/components/menuitem/MenuItem';
import { Stepper } from '../index';

export interface IPropTypes {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * An array of menuitems.
	 */
	model: MenuItem[];
	/**
	 * Index of the active item.
	 */
	activeIndex?: number;
	/**
	 * Whether the items are clickable or not.
	 */
	readOnly?: boolean;
	/**
	 * Inline style of the component.
	 */
	style?: string;
	/**
	 * Style class of the component.
	 */
	className?: string;
	/**
	 * Callback to invoke when the new step is selected.
	 */
	onSelect?: (e: { originalEvent: React.SyntheticEvent; item: MenuItem; index: number }) => void;
	/**
	 * Defines the variant of the component
	 */
	variant?: 'dot' | 'circle-number' | 'square-number' | 'square-icon-center' | 'square-icon-left';
}

export const StepperDoc: FC<IPropTypes> = props => {
	return <Stepper {...props} />;
};

export default React.memo(Stepper);
