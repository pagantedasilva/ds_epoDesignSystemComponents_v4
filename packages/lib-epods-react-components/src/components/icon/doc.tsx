import React, { Component } from 'react';

/**
 * Visually indicate an action or option.
 */
export class DocIcon extends Component<IPropTypes> {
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
	 * Icon name
	 */
	icon: string;
	/**
	 * Icon size
	 */
	size?: string;
	/**
	 * Icon color
	 */
	color?: string;
}
