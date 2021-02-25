import { Panel } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * Called when a panel is expanded or collapsed.
	 */
	onChange?: (args: { expanded: boolean }) => any;
	/**
	 * Called when user clicks the header.
	 */
	onClick?: (e: Event) => any;
	/**
	 * Called on key press.
	 */
	onKeyDown?: (e: KeyboardEvent) => any;
	/**
	 * Render an UL tag a a container. Default true.
	 */
	renderPanelContent?: boolean;
	/**
	 * SEO improvements.
	 */
	renderAll?: boolean;
	/**
	 * Defines if the panel is expanded.
	 */
	expanded?: boolean;
	/**
	 * Content of the panel.
	 */
	children?: ReactNode;
	/**
	 * Action button label
	 */
	action?: string;
	/**
	 * Action button action.
	 */
	onAction?: (e?: Event) => void;
}

export const DocPanel: FC<IPropTypes> = props => {
	return <Panel {...props}>{props.children}</Panel>;
};

export default React.memo(Panel);
