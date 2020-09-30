import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { VARIANT, KIND } from 'baseui/tag';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * Compact UI to display a collection of concise information.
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
	kind?: keyof KIND;
	/**
	 * Defines tags look. Set it to one of VARIANT[key] values. Defaults to VARIANT.light
	 * */
	variant?: keyof VARIANT;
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
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

export default DocTag;
