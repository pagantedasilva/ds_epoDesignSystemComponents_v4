import React from 'react';
import { TreeView as _TreeView } from './TreeView';
import { flattenTree, propagateSelectChange } from './TreeView/utils';

export const TreeView = _TreeView;
export { flattenTree, propagateSelectChange };
export {
	TreeItem,
	TreeItemElement,
	LabelIcon,
	LabelArrow,
	LabelCheckBox,
	Label,
	LabelActions,
	LabelContainer,
} from './TreeView/viewTreeItem';
