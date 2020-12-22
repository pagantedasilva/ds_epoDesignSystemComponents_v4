import React, { Component } from 'react';

/**
 * Visually indicate an action or option.
 */
export class DocLink extends Component<IPropTypes> {
	static defaultProps = {
		icon: '',
		size: 'default',
		color: 'black',
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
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
	 * TODO : Check if it works properly
	 */
	// tooltip?: object;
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

	/**
	 * Disabled state for the link
	 */
	disabled?: boolean;
}
