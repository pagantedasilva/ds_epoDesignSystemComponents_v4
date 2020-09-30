import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * Cards are a self-contained unit of information, usually as part of a feed or series of similar content.
 * Cards have a dynamic range of modifiers that allow text-only, text and illustration, and photography.
 * All cards have an option to include text links or buttons as a primary action.
 * The entire card can become an active click-target.
 */
export class DocCard extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Card image
	 */
	image?: string;
	/**
	 * Header text
	 */
	title?: string;
	/**
	 * Header icon
	 */
	icon?: string;
	/**
	 * Main content of the card
	 */
	children: ReactNode;
	/**
	 * Action button text
	 */
	action?: string;
	/**
	 * Action button onClick event
	 */
	onAction?: (e?: Event) => void;
	/**
	 * id attribute
	 */
	id?: string;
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

export default DocCard;
