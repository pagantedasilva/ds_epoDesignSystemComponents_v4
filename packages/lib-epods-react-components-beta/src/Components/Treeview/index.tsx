import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { ISmartProps as ISSmartProps } from './stateful-types';
import { View as SView } from './stateful-view';
import { toggleIsExpanded as _toggleIsExpanded } from 'baseui/tree-view';
import { TreeLabelInteractable as _TreeLabelInteractable } from 'baseui/tree-view';

export type TreeViewProps = ISmartProps;
export const toggleIsExpanded = _toggleIsExpanded;
export const TreeLabelInteractable = _TreeLabelInteractable;

export const toggleIsSelected = (prevData: any, node: any) => {
	let newData = { ...prevData };
	newData.selected = !newData.selected;
	console.log('newData', newData);
	return newData;
};

// export const toggleIsExpanded = (
// 	arr: TreeNodeT<>[],
// 	toggledNode: TreeNodeT<>,
// 	getId?: (node: TreeNodeT<>) => TreeNodeIdT = (node: TreeNodeT<>) =>
// 	  node.id ? node.id : '',
//   ): TreeNodeT<>[] => {
// 	return arr.map<TreeNodeT<>>(node => {
// 	  const newNode = {...node};
// 	  if (getId(newNode) === getId(toggledNode)) {
// 		newNode.isExpanded = !newNode.isExpanded;
// 	  }
// 	  if (newNode.children && newNode.children.length) {
// 		newNode.children = toggleIsExpanded(newNode.children, toggledNode);
// 	  }
// 	  return newNode;
// 	});
//   };

export const TreeView = (props: TreeViewProps) => {
	return <View {...props} />;
};

export type StatefulTreeViewProps = ISSmartProps;

export const StatefulTreeView = (props: StatefulTreeViewProps) => {
	return <SView {...props} />;
};
