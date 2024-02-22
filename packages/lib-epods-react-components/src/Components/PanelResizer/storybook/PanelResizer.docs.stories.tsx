import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState, useMemo } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import PanelResizer from '../component/PanelResizer/PanelResizer';
import { useStyletron } from 'baseui';

const defaultTabOptions = [
	{
		label: 'Session history',
		icon: false,
	},
	{ label: 'Clone', icon: 'content_copy', actionId: 'clone' },
	{ label: 'Rename', icon: 'mode_edit', actionId: 'rename' },
	{
		label: 'Delete',
		icon: 'delete',
		actionId: 'delete',
		colorIcon: 'var(--epods--color-text-disabled)',
		disabled: true,
	},
];

export default {
	title: 'Navigation/PanelResizer',
	component: PanelResizer,
	argTypes: {
		activeItemId: { description: 'Item identifier of active tab.' },
		dropdownOptions: { description: 'JSON to configure the actions of each tab.' },
		contextMenuOptions: { description: 'JSON to configure the actions of each tab.' },
		allowCreate: { description: 'Flag to show or hide the create new tab button.' },
		allowEdit: { description: 'Flag to allow tab name changes.' },
		allowDnd: { description: 'Flag to allow tab order changes.' },
		items: { description: 'JSON to configure the tabs.' },
		createTab: {
			description:
				"This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab.",
		},
		activateTab: {
			description:
				"This method is called when user activates a different tab. It should update the 'activeItemId'.",
		},
		swapTabs: {
			description:
				"This method is called when user changes the tabs order. It should update 'items' property with the new order.",
		},
		onDropdownAction: {
			description:
				'This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier.',
		},
		size: {
			description: 'Defines the size of the component based on a list of presets',
			table: {
				category: 'Theme and layout',
				type: {
					summary: '"mini" | "compact" | "default"',
				},
				defaultValue: {
					summary: 'default',
				},
			},
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default'],
			},
		},
		phantomTabs: { description: 'Allows to select between the default solid tabs or phantom styled tabs' },
		contextMenuOnlyOnActive: { description: 'Disables the right click context menu on non active tabs.' },
		truncateText: { description: 'Limits the text size to 150px and truncates it on overflow.' },
		showOptions: {
			description: 'Set the display property of the handle dropdown button.',
		},
	},
	args: {
		activeItemId: '1',
		allowCreate: true,
		allowEdit: true,
		allowDnd: true,
		dropdownOptions: defaultTabOptions,
		contextMenuOptions: defaultTabOptions,
		items: [
			{
				id: '0',
				name: 'Drawer 1',
			},
			{
				id: '1',
				name: 'S',
			},
			{
				id: '2',
				name: 'Drawer 3 very  long name',
			},
			{
				id: '3',
				name: 'Drawer 4 very very  long name',
			},
			{
				id: '4',
				name: 'Dr',
			},
			{
				id: '5',
				name: 'Drawer 6 very very very very  long name',
			},
			{
				id: '6',
				name: 'Drawer 7 very very very very very long name',
			},
			{
				id: '7',
				name: 'Drawer 8 very very very very very very long name',
			},
			{
				id: '8',
				name: 's',
			},
			{
				id: '9',
				name: 'Drawer 10 long name',
			},
			{
				id: '10',
				name: 'Drawer 11 very  long name',
			},
			{
				id: '11',
				name: 'Drawer 12 very very  long name',
			},
			{
				id: '12',
				name: 'Apr',
			},
			{
				id: '13',
				name: 'T',
			},
			{
				id: '14',
				name: 'Drawer 15 very very very very very long name',
			},
			{
				id: '15',
				name: 'I',
			},
			{
				id: '16',
				name: 'Drawer 16 very very very very very very long name',
			},
			{
				id: '17',
				name: 'Drawer 16 very very very very very very long name',
			},
		],
		size: 'default',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
	},
};

export const PlaygroundLite = (args: any) => {
	const [css] = useStyletron();

	return (
		<div className={css({ height: '800px', display: 'flex', alignItems: 'end' })}>
			<PanelResizer items={args.items} />
		</div>
	);
};
