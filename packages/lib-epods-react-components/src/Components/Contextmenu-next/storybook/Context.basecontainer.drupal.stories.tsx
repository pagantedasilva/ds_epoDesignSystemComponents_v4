import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { ContextFooter, ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '../';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList'
import { Paragraph } from '../../Typography';

export default {
	title: 'Drupal/Overlays/ContextMenu/BaseContainer',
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
	parameters: {
		epo: 'drupal-playground',
		docs: {
			source: {
				type: 'code',
				code: `export const Example = () => {
	const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
	function onShow() { console.log('Show'); }
	function onHide() { console.log('Hide'); }

	return (
		<div>
			<h4 onContextMenu={onContextMenu}>Right-click to see the menu</h4>
			<ContextMenu {...menuProps} closeOnClick>
				<ContextMenuItem>
					<PlaceholderComponent className="m-m w-auto" />
				</ContextMenuItem>
			</ContextMenu>
		</div>
	);
}`
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

export const Example = ({ size, ...args }: ContextMenuProps) => {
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



