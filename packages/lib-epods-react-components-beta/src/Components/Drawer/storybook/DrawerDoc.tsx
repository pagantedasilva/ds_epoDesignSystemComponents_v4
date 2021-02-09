import { Drawer } from '../index';
import React, { FC, ReactNode } from 'react';


export interface CLOSE_SOURCE {
	closeButton: 'closeButton';
	backdrop: 'backdrop';
	escape: 'escape';
  }

/**
 * Drawers provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {
	/**
	 * Window side from which the drawer originates from.
	 */
	anchor?: 'top' | 'right' | 'bottom' | 'left';
	/**
	 * Drawer content.
	 */
	children?: ReactNode;
	/**
	 * Whether the drawer should be closeable by the user.
	 */
	closeable?: boolean;
	/**
	 * Determines if the drawer is open.
	 */
	isOpen?: boolean;
	/**
	 * Callback invoked when backdrop is clicked.
	 */
	onBackdropClick?: (event: React.MouseEvent<HTMLElement>) => any;
	/**
	 * A callback that is invoked when the modal will close.
	 */
	onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
	/**
	 * Callback invoked when escape key is pressed.
	 */
	onEscapeKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => any;
	/**
	 * Whether the backdrop should be shown.
	 */
	showBackdrop?: boolean;
	/**
	 * Defines the modal size.
	 */
	size?: 'default' | 'full' | 'auto';
	maintitle?: ReactNode;
	subtitle?: ReactNode;
	offset?: string;
	zIndex?: number;
}

export const DocDrawer: FC<IPropTypes> = (props) => {
    return (
        <Drawer {...props}/>
    )
}

export default React.memo(Drawer);