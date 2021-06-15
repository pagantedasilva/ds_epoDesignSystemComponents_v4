import React, { Component } from 'react';
import { ISmartState } from './types';

/**
 * Sub-component Item
 */
export class DocList extends Component<IPropTypes, ISmartState> {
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
	 * Array of items in the list.
	 */
	items: [];
	/**
	 * Message to be displayed if no options is found for a search query.
	 * Type: React node
	 */
	noResultsMsg: any;
	/**
	 * Callback executed on menu item clicks.
	 */
	onItemSelect: Function;
}

export default DocList;
