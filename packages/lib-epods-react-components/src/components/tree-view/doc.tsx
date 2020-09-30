import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';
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

export default DocTreeView;
