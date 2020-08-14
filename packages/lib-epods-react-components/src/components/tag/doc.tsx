import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { KIND, VARIANT } from 'baseui/tag';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocTag extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		kind: 'neutral',
		variant: 'light',
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Visible label
	 */
	children: ReactNode;
	/**
	 * Include or exclude the "x" button and click action.
	 * */
	closeable?: boolean;
	/**
	 * The color theme to be applied to a Tag.
	 * */
	color?: string;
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
	 * Defines tags look by purpose. Set it to one of KIND[key] values. Defaults to KIND.primary
	 * */
	kind?: KIND;
	/**
	 * Defines tags look. Set it to one of VARIANT[key] values. Defaults to VARIANT.light
	 * */
	variant?: VARIANT;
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
	onClick?: null | ((event: Event) => void);
	/**
	 * onkeydown handler for the tag.
	 * */
	onKeyDown?: null | ((event: Event) => void);
}

export default DocTag;
