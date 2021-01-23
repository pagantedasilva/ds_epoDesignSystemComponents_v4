/**
 * Spinners provide a visual cue that an action is processing awaiting a course of change or a result.
 */
import React, { Component } from 'react';

export class DocSpinner extends Component<ISpinnerProps> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

export interface ISpinnerProps {
	/**
	 * aria-label attribute
	 */
	'aria-label'?: string;
	/**
	 * Size used for the spinner.
	 */
	size?: number | string;
	/**
	 * Color used for the spinner.
	 */
	color?: string;
	/**
	 * Title attribute.
	 */
	title?: string;
}
