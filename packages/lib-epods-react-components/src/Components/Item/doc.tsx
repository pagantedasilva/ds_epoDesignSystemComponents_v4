import React, { Component } from 'react';
import { ISmartState } from './types';

/**
 * Sub-component Item
 */
export class DocItem extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		items: [],
		noResultsMsg: null,
		renderAll: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Left-hand icon to render in the list item.
	 * type: react node
	 */
	artwork: any;

	/**
	 * Defines the size of the artwork.
	 */
	artworkSize: 'small' | 'medium' | 'large';

	/**
	 * List item content.
	 * type: react node
	 */
	children: any;

	/**
	 * Right-hand content to render in the list item.
	 * type: react node
	 */
	endEnhancer: any;

	/**
	 * Renders the list item smaller to convey hierarchy.
	 */
	sublist: boolean;
}

export default DocItem;
