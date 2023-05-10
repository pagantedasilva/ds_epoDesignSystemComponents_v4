import { ReactNode } from 'react';
import { colourPalette } from '../../Utilities/types/SharedProps';

export interface IBadgeColors {
	green: 'green';
	grey: 'grey';
	red: 'red';
	blue: 'blue';
	default: 'default';
	lightindigo: 'lightindigo';
	lightpurple: 'lightpurple';
	lightblue: 'lightblue';
	lightneutral: 'lightneutral';
	lightamber: 'lightamber';
	outline: 'outline';
}

export type TSize = 'mini' | 'compact' | 'default' | 'large' | string;

export type BadgeColors =
	| 'default'
	| 'green'
	| 'red'
	| 'grey'
	| 'lightindigo'
	| 'lightpurple'
	| 'lightblue'
	| 'lightneutral'
	| 'lightamber'
	| 'outline'
	| 'blue';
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
	/**
	 * Defines if the badge is a "dot/notification" badge
	 * or a classic badge (with label)
	 */
	isDot?: boolean;
	borderStyle?: 'solid' | 'dashed' | 'dotted';
	borderColor?: colourPalette | string;
	borderWidth?: string;
	borderRadius?: 'square' | 'rounded-sm' | 'rounded' | 'rounded-lg';
	backgroundColor?: colourPalette | string;
	textColor?: colourPalette | string;
	fontSize?: 'compact' | 'default';
	fontWeight?: 'regular' | 'semibold' | 'bold';
	disabledBackgroundColor?: colourPalette | string;
	disabledBorderColor?: colourPalette | string;
	disabledTextColor?: colourPalette | string;
}
