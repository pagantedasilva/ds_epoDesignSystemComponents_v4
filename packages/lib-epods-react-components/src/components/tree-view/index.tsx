import React, { useState } from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { styled } from 'baseui';
import { TreeNode } from 'baseui/tree-view';
import { Toggle } from '../toggle';
import { labelStyle, textStyle } from './styles';

type EpoType = Omit<ISmartProps, 'data'>;

export const EpoTreeView = (props: EpoType) => {
	const { initialData = [], checkbox = false, bold = 0, ...rest } = props;
	const Label = styled('div', {
		display: 'flex',
		flexGrow: 1,
		paddingRight: '5px',
	});
	const extraLabel = (node: TreeNode) => {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const [value, setValue] = useState(node.checked) as any;
		let fontWeight = 'normal' as any;
		switch (bold) {
			case 0:
				break;
			case 1:
				fontWeight = 'bold';
				break;
			case 2:
				if (node.children) {
					fontWeight = 'bold';
				}
				break;
			default:
				fontWeight = 'normal';
				break;
		}
		return (
			<>
				{checkbox ? (
					<Toggle
						checkmarkType="checkbox"
						text="Checkbox"
						checked={value}
						onChange={(e: any) => setValue(e.target.checked)}
					/>
				) : null}
				<Label style={labelStyle}>
					<span>{node.leftLabel}</span>
					<span style={textStyle(fontWeight)}>{node.name}</span>
					<span style={{ alignItems: 'center', display: 'flex' }}>{node.rightLabel}</span>
				</Label>
			</>
		);
	};
	const childrenFunction = (data: any): any => {
		data.label = extraLabel;
		data.isExpanded = !!data.isExpanded;
		if (data.children) {
			for (const children of data.children) {
				const res = childrenFunction(children);
				if (res) {
					return res;
				}
			}
		}
	};
	initialData &&
		initialData.map((prop: any) => {
			childrenFunction(prop);
		});
	return <View {...rest} data={initialData as any} />;
};

export const TreeView = EpoTreeView;
