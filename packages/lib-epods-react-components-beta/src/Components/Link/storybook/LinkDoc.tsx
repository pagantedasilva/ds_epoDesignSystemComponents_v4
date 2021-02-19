import React, { FC, ReactNode } from 'react';
import { Link } from '../index';

/**
 * Visually indicate an action or option.
 */
export interface IPropTypes {
	/**
	 * link text
	 */
	label?: string;
	/**
	 * Icon before the text
	 */
	iconBefore?: string;
	/**
	 * Icon after the text
	 */
	iconAfter?: string;
	/**
	 * URL link
	 */
	url?: string;
	/**
	 * link text
	 */
	children?: any;
	/**
	 * 
	 */
	disabled?: boolean;
	/**
	 * Alternative action to url
	 */
	onClick?: (e?: any) => void;
	/**
	 * id attribute
	 */
	id?: any;
	/**
	 * name attribute
	 */
	name?: string;
	/**
	 * Routing options (INavLink)
	 */
	navLink?: {
		to: string;
		label: string;
		exact?: boolean;
		strict?: boolean;
		activeStyle?: {};
		activeClassName?: string;
	};
	/**
	 * set color of the icon
	 */
	iconColor?: string;
	className?: string;
	tabindex?: string;
}


export const DocLink: FC<IPropTypes> = (props) => {
    return (
        <Link url="#" {...props}/>
    )
}

export default React.memo(Link);