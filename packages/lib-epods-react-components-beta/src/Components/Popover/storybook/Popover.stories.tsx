import React from 'react';
import { PopoverDoc as Popover } from './PopoverDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { PopoverProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Overlays/Popover',
	component: Popover,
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

export const Default = (args: PopoverProps) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<Popover content="Popovers display short messages." {...args}>
				Popover stateful example in texts
			</Popover>
		</p>
	);
};

export const Left = (args: PopoverProps) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<Popover content="Popovers display short messages." placement="left" {...args}>
					Popover stateful example in texts
				</Popover>
			</p>
		</div>
	);
};

export const Right = (args: PopoverProps) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<Popover content="Popovers display short messages." placement="right" {...args}>
					Popover stateful example in texts
				</Popover>
			</p>
		</div>
	);
};

export const Top = (args: PopoverProps) => {
	return (
		<div style={{ marginTop: '50px' }}>
			<p style={{ textAlign: 'center' }}>
				<Popover content="Popovers display short messages." placement="top" {...args}>
					Popover stateful example in texts
				</Popover>
			</p>
		</div>
	);
};

export const Bottom = (args: PopoverProps) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<Popover content="Popovers display short messages." placement="bottom" {...args}>
				Popover stateful example in texts
			</Popover>
		</p>
	);
};

export const PopoverButton = (args: PopoverProps) => {
	return (
		<Popover content="Popovers display short messages." placement="right" triggerType="hover" {...args}>
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Popover>
	);
};

export const PopoverLink = (args: PopoverProps) => {
	return (
		<Popover content="Popovers display short messages." triggerType="hover" {...args}>
			<span>
				<Link label="Link text" allowed />
			</span>
		</Popover>
	);
};

export const CustomPopoverWithButton = (args: PopoverProps) => {
	return (
		<p>
			<Popover
				content="Popover display short messages."
				DSComponent={<Button theme="primary">Click me</Button>}
				{...args}
			>
				Popover stateful example in texts
			</Popover>
		</p>
	);
};
