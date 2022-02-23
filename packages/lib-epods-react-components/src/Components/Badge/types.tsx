import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface IBadgeColors {
	green: 'green';
	grey: 'grey';
	red: 'red';
}
export type TSize = 'mini' | 'compact' | 'default' | 'large' | string;

export interface IBadgeProps extends React.ComponentPropsWithRef<'span'> {
	/**
	 * Defines the variant of the component
	 */
	theme?: keyof IBadgeColors;
	/**
	 * Defines the variant of the component
	 */
	disabled?: boolean;
	/**
	 * Content of the badge
	 */
	children?: ReactNode;
	/**
	* Sizes of the badge
	*/
	size?: TSize;
}
