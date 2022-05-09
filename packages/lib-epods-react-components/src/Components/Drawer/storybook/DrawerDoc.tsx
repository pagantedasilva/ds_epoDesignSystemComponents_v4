import { Drawer as BaseDrawer } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface CLOSE_SOURCE {
	closeButton: 'closeButton';
	backdrop: 'backdrop';
	escape: 'escape';
}

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Window side from which the drawer originates
	 */
	anchor?: 'top' | 'right' | 'bottom' | 'left';
	/**
	 * Content of the drawer
	 */
	children?: ReactNode;
	/**
	 * If true, adds a close drawer icon button
	 */
	closeable?: boolean;
	/**
	 * Sets the status of the drawer
	 */
	isOpen?: boolean;
	/**
	 * Calls an onBackdropClick event
	 */
	onBackdropClick?: (event: React.MouseEvent<HTMLElement>) => any;
	/**
	 * Calls an onClose event
	 */
	onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
	/**
	 * Calls an onEscapeKeyDown event
	 */
	onEscapeKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => any;
	/**
	 * Whether the backdrop should be shown or not
	 */
	showBackdrop?: boolean;
	/**
	 * Whether the backdrop should be removed or not
	 */
	//removeBackdrop?: boolean;
	/**
	 * Defines the size of the component
	 */
	size?: 'default' | 'full' | 'auto';
	mountNode?: HTMLElement;
}

export const Drawer: FC<IPropTypes> = props => {
	return <BaseDrawer {...props} />;
};

export default React.memo(Drawer);
