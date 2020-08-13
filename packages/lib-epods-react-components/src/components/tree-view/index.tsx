import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { styled } from 'baseui';
import { TreeNode } from 'baseui/tree-view';
import { Toggle } from '../toggle';

type EpoType = Omit<ISmartProps, 'data'>;

export const EpoTreeView = (props: EpoType) => {
	const { initialData = [], checkbox = false, bold = 0, ...rest } = props;
	const Label = styled('div', {
		display: 'flex',
		flexGrow: 1,
		paddingRight: '5px',
	});
	const extraLabel = (node: TreeNode) => {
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
				{checkbox ? <Toggle checkmarkType="checkbox" text="Checkbox" checked={node.checked}></Toggle> : null}
				<Label
					style={{
						alignItems: 'center',
						display: 'flex',
						fontSize: 'var(--epods--font-size-p)',
						fontFamily: 'var(--epods--font-secondary)',
						color: 'var(--epods--color-brand-grey)',
						height:
							'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
					}}
				>
					<span>{node.leftLabel}</span>
					<span style={{ flexGrow: 1, fontWeight: fontWeight }}>{node.name}</span>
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
