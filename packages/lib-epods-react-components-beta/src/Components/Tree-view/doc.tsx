import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { TreeNode, TreeViewOverrides } from 'baseui/tree-view';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocTreeView: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The TreeView is used to display a hierarchical list of items.
 *
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocTreeView extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		indentGuides: false,
		bold: 0,
		checkbox: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Tree View data structure.
	 */
	data: TreeNode[];
	/**
	 * Let's you set a custom mapping node => id function.
	 */
	getId?: (node: TreeNode) => number | string;
	/**
	 * Displays indent guides
	 */
	indentGuides?: boolean;
	/**
	 * Called every time an tree item is clicked.
	 */
	onToggle?: (node: TreeNode) => void;
	/**
	 * Lets you customize all aspects of the component.
	 */
	overrides?: TreeViewOverrides;
	/**
	 * Renders all tab content for SEO purposes regardless of tab active state.
	 */
	renderAll?: boolean;
	/**
	 * Set bold option (0: no bolds, 1: all bold, 2: only parents bold)
	 */
	bold?: number;
	/**
	 * Add checkboxes to every Label
	 */
	checkbox?: boolean;
	/**
	 * Tray navigation variant
	 */
	trayNavigation?: boolean;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}

export default DocTreeView;
