import { Tag } from '../index';
import React, { FC, ReactNode } from 'react';
import { VARIANT } from 'baseui/tag';

export interface IPropTypes {
	/**
	 * Visible label
	 */
	children: ReactNode;
	/**
	 * Include or exclude the "x" button and click action.
	 * */
	closeable?: boolean;
	/**
	 * Disable control from being changed.
	 * */
	disabled?: boolean;
	/**
	 * Is tag focused.
	 * */
	isFocused?: boolean;
	/**
	 * Is tag hovered.
	 * */
	isHovered?: boolean;
	/**
	 * 	The colour theme to be applied to a Tag.
	 * */
	customColor?: string;
	/**
	 * 	The label colour theme for the Tag.
	 * */
	textColor?: string;
	/**
	 * 	The hover colour for the action button element.
	 * */
	actionHoverColor?: string;
	/**
	 * 	The active colour for the action button element.
	 * */
	actionActiveColor?: string;
	/**
	 * 	The icon colour for the action button element.
	 * */
	actionIconColor?: string;
	/**
	 * Defines tags look. Set it to one of VARIANT[key] values. Defaults to VARIANT.light
	 * */
	variant?: Exclude<keyof VARIANT, 'light'>;
	/**
	 * Text to display in native OS tooltip on long hover.
	 * */
	title?: string;
	/**
	 * onClick handler for the action button element.
	 * */
	onActionClick?: (e: Event, children?: ReactNode) => void;
	/**
	 * keydown handler for the action button element.
	 * */
	onActionKeyDown?: (e: Event, children?: ReactNode) => void;
	/**
	 * onClick handler for the tag. Passing an onClick handler also makes the tag clickable.
	 * */
	onClick?: (e: Event, children?: ReactNode) => void;
	/**
	 * onkeydown handler for the tag.
	 * */
	onKeyDown?: (e: Event, children?: ReactNode) => void;
}

export const DocTag: FC<IPropTypes> = props => {
	return <Tag {...props} />;
};

export default React.memo(Tag);
