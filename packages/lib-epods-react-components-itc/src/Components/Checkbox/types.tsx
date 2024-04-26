import { ReactNode } from "react";

export type TTextDisplayMode = 'truncated' | 'wrapped';

export interface CheckboxPropsBase {
	/**
	 * Defines custom icon to replace the check box
	 */
	checkmarkIcon?: string;
	/**
	 * Defines the custom icon colour to replace the check box when checked
	 */
	checkmarkIconActive?: string;
	/**
	 * A description below the label
	 */
	description?: ReactNode;
	/**
	 * Sizes of the checkbox
	 */
	size?: 'large' | 'default' | 'compact' | 'mini' | string;
	/**
	 * Controls how the text is displayed: either truncated or wrapped into multiple lines
	 */
	textDisplayMode?: TTextDisplayMode;
}