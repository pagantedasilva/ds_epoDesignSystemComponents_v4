import React from 'react';
import { PopoverDoc as Popover } from './PopoverDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { PopoverProps } from '../';

export default {
	title: 'Overlays/Popover',
	component: Popover,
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

export const Default = (args: PopoverProps) => {
	return (
		<p>
			<Popover content="Popovers display short messages." {...args}>
				Popover stateful example in texts
			</Popover>
		</p>
	);
};

export const Left = (args: PopoverProps) => {
	return (
		<div style={{ marginLeft: '250px' }}>
			<p>
				<Popover content="Popovers display short messages." placement="left" {...args}>
					Popover stateful example in texts
				</Popover>
			</p>
		</div>
	);
};

export const Right = (args: PopoverProps) => {
	return (
		<div style={{ marginRight: '50px' }}>
			<p>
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
			<p>
				<Popover content="Popovers display short messages." placement="top" {...args}>
					Popover stateful example in texts
				</Popover>
			</p>
		</div>
	);
};

export const Bottom = (args: PopoverProps) => {
	return (
		<p>
			<Popover content="Popovers display short messages." placement="bottom" {...args}>
				Popover stateful example in texts
			</Popover>
		</p>
	);
};

export const PopoverButton = (args: PopoverProps) => {
	return (
		<Popover content="Popovers display short messages." placement="right" {...args}>
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Popover>
	);
};

export const PopoverLink = (args: PopoverProps) => {
	return (
		<Popover content="Popovers display short messages." {...args}>
			<span>
				<Link url="#" label="Link text" allowed target="_blank" />
			</span>
		</Popover>
	);
};
