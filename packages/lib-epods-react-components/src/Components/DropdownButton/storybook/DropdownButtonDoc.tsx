import React, { FC, ReactNode } from 'react';
import { ISmartProps, TItem } from "../types";
import { DropdownButton } from '../index';

export interface IPropTypes extends ISmartProps {
	/**
	 * Defines the variant of the components
	 */
	theme?: 'primary' | 'secondary' | 'tertiary' | 'toggle';
	/**
	 * Defines the icon for each item list
	 */
	icon?: string | boolean;
	/**
	 * Content of the Dropdown button
	 */
	children?: ReactNode;
	/**
	 * Defines the shape of the item list
	 */
	items?: {
		id?: number;
		label: string;
		disabled?: boolean;
		icon?: string;
		checked?: boolean;
	}[];
	/**
	 * Event triggered when an item is selected
	 */
	onItemSelect?: (item: TItem) => void;
	/**
	 * The style object used for list
	 */
	styleListContainer?: object;
	/**
	 * Renders the list items should be checkboxes
	 */
	multiselect?: boolean;
	/**
	 * Renders the dropdown list in disabled mode
	 */
	disabled?: boolean;
}

export const DropdownButtonDoc: FC<IPropTypes> = props => {
	return <DropdownButton {...props} />;
};

export default React.memo(DropdownButton);
