import React, { FC, ReactNode } from 'react';
import { Dialog } from '../index';
import { CLOSE_SOURCE, ISmartCustomProps, ROLE, SIZE } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Sets whether the Modal should be displayed by easing in and out.
	 */
	animate?: boolean;
	/**
	 * If true, focus will shift to the first interactive element within the modal.
	 */
	autofocus?: boolean;
	/**
	 * If true, focus will be locked to the modal contents.
	 */
	focusLock?: boolean;
	/**
	 * Modal content.
	 */
	children?: ReactNode;
	/**
	 * Whether the modal should be closeable by the user.
	 */
	closeable?: boolean;
	/**
	 * Toggles the modal visibility.
	 */
	isOpen?: boolean;
	/**
	 * Ustable property to mount the dialog into a specific node.
	 */
	mountNode?: HTMLElement;
	/**
	 * A callback that is invoked when the modal will close.
	 */
	onClose?: (args: {closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE]}) => any;
	/**
	 * Defines the modal role.
	 */
	role?: ROLE[keyof ROLE];
	/**
	 * Defines the modal size.
	 */
	size?: SIZE[keyof SIZE];
	/**
	 * Makes modal scrollable while cursor is over the modal's backdrop. Will be removed and implemented as the default behavior in the next major version.
	 */
	unstable_ModalBackdropScroll?: boolean;

}


export const DocDialog: FC<IPropTypes> = (props) => {
    return (
        <Dialog {...props}/>
    )
}

export default React.memo(Dialog);