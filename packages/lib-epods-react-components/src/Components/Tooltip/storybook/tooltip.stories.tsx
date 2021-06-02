import React from 'react';
import { TooltipDoc as Tooltip } from './TooltipDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { TooltipProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Overlays/Tooltip',
	component: Tooltip,
	argsType: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (args: TooltipProps) => {
	return (
		<p>
			<Tooltip content="Tooltips display short messages">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</p>
	);
};

export const Left = (args: TooltipProps) => {
	return (
		<div style={{ marginLeft: '25rem' }}>
			<Tooltip content="Tooltips display short messages." placement="left">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Right = (args: TooltipProps) => {
	return (
		<div style={{ marginRight: '5rem' }}>
			<Tooltip content="Tooltips display short messages." placement="right">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Top = (args: TooltipProps) => {
	return (
		<div style={{ marginTop: '5rem' }}>
			<Tooltip content="Tooltips display short messages." placement="top">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Bottom = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages" placement="bottom">
			<span>
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</span>
		</Tooltip>
	);
};

export const TooltipButton = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages" placement="right">
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Tooltip>
	);
};

export const TooltipLink = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages">
			<span>
				<Link tabIndex={0} href="#" target="_blank">
					Link text
				</Link>
			</span>
		</Tooltip>
	);
};

export const TooltipWithAnchor = (args: TooltipProps) => {
	return (
		<Tooltip
			content="Tooltip "
			placement="right"
			anchor={{ Anchor: 'span', anchorProps: { style: { display: 'inline-block' } } }}
		>
			<div style={{ display: 'inline-block' }}>Some text in DIV</div>
		</Tooltip>
	);
};
