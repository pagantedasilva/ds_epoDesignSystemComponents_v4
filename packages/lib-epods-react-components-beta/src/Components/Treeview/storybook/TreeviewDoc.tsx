import React, { FC, ReactNode } from 'react';
import { TreeView } from '../index';
import { ISmartCustomProps, TreeNode } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 *
	 */
	data: TreeNode[];
	/**
	 *
	 */
	indentGuides?: boolean;
	/**
	 *
	 */
	onToggle?: (node: TreeNode) => void;
	/**
	 *
	 */
	getId?: (node: TreeNode) => number | string;
	/**
	 *
	 */
	renderAll?: boolean;
	/**
	 *
	 */
	singleExpanded?: boolean;
}

export const DocTreeView: FC<IPropTypes> = props => {
	return <TreeView {...props} />;
};

export default React.memo(TreeView);
