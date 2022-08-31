import React from 'react';
import { ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '..';
import { Paragraph } from '../../Typography';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'

export default {
	title: 'Overlays/ContextMenu',
	component: ContextMenu,
	argTypes: {
		size: {
			table: { category: 'Theme and layout' },
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default', 'large'],
			},
			defaultValue: 'default'
		},
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const Playground = ({ size, ...args }: ContextMenuProps) => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	const props = { ...menuProps, size };

	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	return (
		<div style={{ height: '200px' }}>
			<h4 tabIndex={0} onContextMenu={onContextMenu}>Right-click to see the menu</h4>
			<ContextMenu {...props} closeOnClick>
				<ContextMenuItem>
					{/* <PlaceholderComponent className="m-m w-auto" /> */}
					<Paragraph size={size as any} className="m-0" style={{ maxWidth: '300px' }}>A context menu (also called contextual, shortcut, and pop up or pop-up menu) is a menu in a graphical user interface (GUI) that appears upon user interaction, such as a right-click mouse operation.</Paragraph>
				</ContextMenuItem>
			</ContextMenu>
		</div>
	);
}



