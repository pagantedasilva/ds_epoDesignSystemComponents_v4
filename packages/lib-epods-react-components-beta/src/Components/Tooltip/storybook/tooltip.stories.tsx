import React from 'react';
import { TooltipDoc as Tooltip, ITooltipProps } from './TooltipDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';

export default {
	title: 'Components/Overlays/Tooltip',
	component: Tooltip,
	parameters: {
		docs: {
			description: {
				component:
					'Tooltip allows users to make a choice between two states. When the user actions the Toogle, it will trigger the state change. If you need a submit operation before triggering the action, use Checkbox instead. If you need to switch between 2 different options (i.e.; grid display or list display), use a Button group instead.',
			},
		},
	},
};

export const Default = (args: ITooltipProps) => {
	return (
		<p>
			<Tooltip content="Tooltips display short messages." {...args}>
				Tooltip stateful example in texts
			</Tooltip>
		</p>
	);
};

export const Left = (args: ITooltipProps) => {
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

export const Right = (args: ITooltipProps) => {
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

export const Top = (args: ITooltipProps) => {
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

export const Bottom = (args: ITooltipProps) => {
	return (
		<p>
			<Tooltip content="Tooltips display short messages." position="bottom" {...args}>
				Tooltip stateful example in texts
			</Tooltip>
		</p>
	);
};

export const TooltipButton = (args: ITooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages." position="right" {...args}>
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Tooltip>
	);
};

export const TooltipLink = (args: ITooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages." {...args}>
			<span>
				<Link url="#" label="Link text" allowed target="_blank" />
			</span>
		</Tooltip>
	);
};
