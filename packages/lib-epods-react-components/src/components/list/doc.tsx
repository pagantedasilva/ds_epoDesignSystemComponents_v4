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
	 * Array of items in the menu.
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

	/**
	 * Renders all menu content for SEO purposes regardless of menu state.
	 */
	renderAll: boolean;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

export default DocList;
