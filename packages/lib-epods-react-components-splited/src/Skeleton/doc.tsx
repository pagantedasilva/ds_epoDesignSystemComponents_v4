/**
 * Skeletons provide a visual cue that an action is processing awaiting a course of change or a result.
 */
import React, { Component } from 'react';

export class DocSkeleton extends Component<ISkeletonProps> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

export interface ISkeletonProps {
	/**
	 * Lets you choose whether the skeleton has an animation
	 */
	animation?: boolean;

	/**
	 * Defines the height of the skeleton root
	 */
	height?: string;

	/**
	 * Defines the number of sub elements in the skeleton root
	 */
	rows?: number;

	/**
	 * Defines the width of the skeleton root
	 */
	width?: string;

	/**
	 * backgroundColor
	 */
	backgroundColor?: string;

	/**
	 * borderRadius
	 */
	borderRadius?: string;

	/**
	 * rowHeight
	 */
	rowHeight?: string;
}
