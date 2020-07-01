import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { styled } from 'baseui';
import { TreeNode } from 'baseui/tree-view';

export const EpoTreeView = (props: ISmartProps) => {
	const Label = styled('div', {
		display: 'flex',
		flexGrow: 1,
		paddingRight: '5px',
	});
	const extraLabel = (node: TreeNode) => {
		return (
			<Label>
				<span style={{ flexGrow: 1 }}>{node.name}</span>
				<span>{node.extraLabel}</span>
			</Label>
		);
	};
	const childrenFunction = (data: any): any => {
		data.label = extraLabel;
		if (data.children) {
			for (const children of data.children) {
				const res = childrenFunction(children);
				if (res) {
					return res;
				}
			}
		}
	};
	props.data &&
		props.data.map(prop => {
			childrenFunction(prop);
		});

	return <View {...props} />;
};

export const TreeView = withPermissions(EpoTreeView);
