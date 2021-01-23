import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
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
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}

export default DocTag;
