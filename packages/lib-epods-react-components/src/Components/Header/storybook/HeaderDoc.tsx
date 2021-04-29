import { Header } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Defines the icon as ReactNode
	 */
	icon?: ReactNode;
	/**
	 * Defines the menu className
	 */
	iconClass?: string;
	/**
	 * Defines the brand name as string
	 */
	appName?: string;
	/**
	 * Defines the menu as ReactNode
	 */
	hasDrawerMenu?: ReactNode;
	/**
	 * Defines the menu as ReactNode
	 */
	onClickDrawerMenu?: (event: MouseEvent) => void;
	/**
	 * Defines the menu className
	 */
	menuClass?: string;
	/**
	 * Defines the left side of the (e.g. navigation)
	 */
	leftSide?: ReactNode;
	/**
	 * Defines the right side of the (e.g. search, action bar, alerts, user profile)
	 */
	rightSide?: ReactNode;
	/**
	 * Defines the zIndex of the header (e.g. drawer use case)
	 */
	zIndex?: number;
	/**
	 * Defines the background color of the header
	 */
	backgroundColor?: string;
}

export const DocHeader: FC<IPropTypes> = props => {
	return <Header {...props}/>;
};

export default React.memo(Header);
