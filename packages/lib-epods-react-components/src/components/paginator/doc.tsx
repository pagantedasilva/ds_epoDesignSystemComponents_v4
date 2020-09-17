/**
 * Paginators provide a visual cue that an action is processing awaiting a course of change or a result.
 */
import React, { Component } from 'react';

export class DocPagination extends Component<IPaginationProps> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

export interface IPaginationProps {
	/**
	 * The currently selected page.
	 */
	currentPage?: number;

	/**
	 * The total number of pages available.
	 */
	numPages?: number;

	/**
	 * Function called when page is changed.
	 */
	onPageChange?: (e: any) => any;

	/**
	 * Renders component in provided size.
	 */
	size?: string;
}
