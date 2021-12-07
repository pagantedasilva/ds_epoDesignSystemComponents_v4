import { ICONS } from './svg';
export interface IIcon extends React.ComponentPropsWithRef<'i'> {
	/**
	 * Sets the id attribute to the root or the main interactive element (if it exists)
	 */
	id?: string;
	/**
	 * Sets the title attribute
	 */
	title?: string;
	/**
	 * Sets the name attribute
	 */
	name?: string;
	/**
	 * A reference to access an input element
	 */
	inputRef?: any;
	/**
	 * Sets the tabindex attribute
	 */
	tabindex?: string | number;
	/**
	 * Sets the role attribute
	 */
	role?: string;

	/**
	 * Sets the className property
	 */
	className?: string;
	/**
	 * Sets aria-errormessage attribute.
	 */
	'aria-errormessage'?: string;
	/**
	 * Sets aria-describedby attribute.
	 */
	'aria-describedby'?: string;
	/**
	 * Sets aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * Sets aria-labelledby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * Sets for attribute.
	 */
	for?: string;
	/**
	 * Sets the icon type
	 */
	icon?: string;
	/**
	 * Sets the icon type
	 */
	size?: string;
	/**
	 * Sets the custom color
	 */
	color?: string;
	/**
	 * Sets the style
	 */
	style?: any;
	/**
	 * Sets the preset size
	 */
	presetSize?: 'small' | 'medium' | 'large' | 'x-large';
	/**
	 * Sets the preset color
	 */
	presetColor?: 'validated' | 'error' | 'warning' | 'information';
}

export interface IIconSVG {
	icon: keyof typeof ICONS;
	size?: string;
	color?: string;
	for?: string;
	className?: string;
	style?: any;
}
