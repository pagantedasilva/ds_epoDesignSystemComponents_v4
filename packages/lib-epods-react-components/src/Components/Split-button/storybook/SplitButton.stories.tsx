import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitButton } from '..';

export default {
	title: 'Basics/Split-button',
	component: SplitButton,
	argTypes: {
		theme: {
			table: { category: 'Control and layout' },
			options: ['primary', 'secondary', 'tertiary', 'toggle'],
		},
		size: {
			table: { category: 'Control and layout' },
			control: { type: 'select' },
			options: ['mini', 'compact', 'default'],
		},
		labeledBy: {
			table: { category: 'Control and layout' },
			control: { type: 'select' },
			options: ['label', 'icon', 'icon-label'],
		},
		labelFromOptions: {
			table: { category: 'Control and layout' },
		},
		toogleActionButton: {
			table: { category: 'Control and layout' },
		},
		hideSelected: {
			table: { category: 'Control and layout' },
		},
		label: {
			table: { category: 'Control and layout' },
		},
		icon: {
			table: { category: 'Control and layout' },
		},
		disabled: {
			table: { category: 'Control and layout' },
		},
		onItemSelect: { table: { disable: true } },
		onClickActionButton: { table: { disable: true } },
		items: { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

const _items = [
	{ id: "001-id", label: 'Send', icon: 'send' },
	{ id: "002-id", label: 'Preview', icon: false },
	{ id: "003-id", label: 'Save', icon: false },
]

export const Basic = ({
	label,
	items = _items,
}) => {
	return <div className="p-m" style={{ height: '200px' }}>
		<SplitButton label={label} items={items} />
	</div>;
};

export const SizeMini = ({
	label,
	items = _items,
}) => {
	return <div className="p-m" style={{ height: '200px' }}>
		<SplitButton size="mini" label={label} items={items} />
	</div>;
};

export const LabelFromOptions = ({
	label,
	items = _items,
}) => {
	return <div className="p-m" style={{ height: '200px' }}>
		<SplitButton labelFromOptions label={label} items={items} />
	</div>;
};

export const ToogleActionButton = ({
	label,
	items = _items,
}) => {
	return <div className="p-m" style={{ height: '200px' }}>
		<SplitButton toogleActionButton label={label} items={items} />
	</div>;
};

export const ThemeTertiary = ({
	label,
	items = _items,
}) => {
	return <div className="p-m" style={{ height: '200px' }}>
		<SplitButton theme="tertiary" label={label} items={items} />
	</div>;
};

