import React from 'react';
import { TooltipDoc as Tooltip } from './TooltipDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { TooltipProps } from '../';

export default {
	title: 'Overlays/Tooltip',
	component: Tooltip,
	argsType: {
        'aria-attrs': { table: { category: 'Element attributes' } },
        'data-attra': { table: { category: 'Element attributes' } },
        id: { table: { category: 'Element attributes' } },
        className: { table: { category: 'Element attributes' } },
        HtmlKey: { table: { category: 'Element attributes' } },
        HtmlRef: { table: { category: 'Element attributes' } },
        HtmlTitle: { table: { category: 'Element attributes' } },
	},
	parameters: {
		docs: {
			description: {
				component:
					'',
			},
		},
	},
};

export const Default = (args: TooltipProps) => {
	return (
		<p>
			<Tooltip content="Tooltips display short messages." {...args}>
				Tooltip stateful example in texts
			</Tooltip>
		</p>
	);
};

export const Left = (args: TooltipProps) => {
	return (
		<div style={{ marginLeft: '250px' }}>
			<p>
				<Tooltip content="Tooltips display short messages." position="left" {...args}>
					Tooltip stateful example in texts
				</Tooltip>
			</p>
		</div>
	);
};

export const Right = (args: TooltipProps) => {
	return (
		<div style={{ marginRight: '50px' }}>
			<p>
				<Tooltip content="Tooltips display short messages." position="right" {...args}>
					Tooltip stateful example in texts
				</Tooltip>
			</p>
		</div>
	);
};

export const Top = (args: TooltipProps) => {
	return (
		<div style={{ marginTop: '50px' }}>
			<p>
				<Tooltip content="Tooltips display short messages." position="top" {...args}>
					Tooltip stateful example in texts
				</Tooltip>
			</p>
		</div>
	);
};

export const Bottom = (args: TooltipProps) => {
	return (
		<p>
			<Tooltip content="Tooltips display short messages." position="bottom" {...args}>
				Tooltip stateful example in texts
			</Tooltip>
		</p>
	);
};

export const TooltipButton = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages." position="right" {...args}>
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Tooltip>
	);
};

export const TooltipLink = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages." {...args}>
			<span>
				<Link url="#" label="Link text" allowed target="_blank" />
			</span>
		</Tooltip>
	);
};
