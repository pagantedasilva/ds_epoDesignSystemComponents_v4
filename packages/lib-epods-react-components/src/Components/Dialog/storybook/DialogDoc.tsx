import React, { FC, ReactNode } from 'react';
import { Dialog, CLOSE_SOURCE, ROLE, SIZE } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Sets whether the Modal should be displayed by easing in and out
	 */
	animate?: boolean;
	/**
	 * If true, focus will shift to the first interactive element within the modal
	 */
	autofocus?: boolean;
	/**
	 * If true, focus will be locked to the modal contents
	 */
	focusLock?: boolean;
	/**
	 * Content of the dialog
	 */
	children?: React.ReactNode;
	/**
	 * If true, adds a close dialog icon button.
	 */
	closeable?: boolean;
	/**
	 * Sets the status of the drawer
	 */
	isOpen?: boolean;
	/**
	 * Sets an HTML element  where to mount the dialog
	 */
	mountNode?: HTMLElement;
	/**
	 * Calls an onClose event
	 */
	onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
	/**
	 * Sets the modal role attribute
	 */
	role?: ROLE[keyof ROLE];
	/**
	 * 	Defines the size of the component
	 */
	size?: SIZE[keyof SIZE];
	/**
	 * Makes modal scrollable while cursor is over the modal's backdrop. Will be removed and implemented as the default behavior in the next major version.
	 */
	unstable_ModalBackdropScroll?: boolean;
}

export const DocDialog: FC<IPropTypes> = props => {
	return <Dialog {...props} />;
};

export default React.memo(Dialog);
