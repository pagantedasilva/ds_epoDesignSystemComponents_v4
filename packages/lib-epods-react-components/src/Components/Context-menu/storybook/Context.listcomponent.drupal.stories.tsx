import React, { useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu, Label, ContextMenuList } from '..';
import { Primary } from '@storybook/addon-docs/blocks';
import { RadioGroup } from '../../Radio-group';
import { Slider } from '../../Slider';
export default {
	title: 'Drupal/Overlays/ContextMenu/UsingListComponent',
	component: ContextMenu,
	argTypes: {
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
		docs: {
			source: {
				type: 'code',
				code: `export const Example = () => {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '300px'
			}}
		>
			<ContextMenuTrigger id="same_unique_identifier">
			<div className="well">Right click to see the menu</div>
			</ContextMenuTrigger>

			<ContextMenu id="same_unique_identifier">
				<MenuItem onClick={handleClick} data={{ item: 'item 1' }}>
					<Label icon="attachment">Attachment</Label>
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					<Label icon="delete">Delete (delete delete delete delete delete delete delete)</Label>
				</MenuItem>
				<MenuItem divider />
				<SubMenu title={<Label icon="cloud_queue">Cloud (cloud cloud cloud cloud cloud cloud cloud)</Label>}>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu title="Another SubMenu">
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu title="Yet Another SubMenu">
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 3' }}>
							SubSubItem 3
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 4' }}>
							SubSubItem 4
						</MenuItem>
					</SubMenu>
					<MenuItem divider />
					<MenuItem onClick={handleClick} data={{ item: 'subitem 2' }}>
						<Label icon="filter_3">SubItem 2</Label>
					</MenuItem>
				</SubMenu>
			</ContextMenu>
		</div>
	);
};`,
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

export const Example = () => {
	const [value, setValue] = useState<any>(null);
	const [valueSlider, setValueSlider] = useState([30]);
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};

	const THIRD_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' },
	];

	const SECOND_CHILD = [
		{ label: 'You have to update the style', icon: false },
		{ label: '..and then the overrides props', icon: 'mode_edit', subList: THIRD_CHILD },
		{ label: 'with a custom component', icon: false },
	];

	const FIRST_CHILD = [
		{ label: 'You have to update the style that is vey loooooooong', icon: false, subList: SECOND_CHILD },
		{ label: '..and then the overrides props', icon: 'mode_edit' },
		{ label: 'with a custom component', icon: 'mode_edit' },
	];

	const items = [
		{ label: 'Nested item One', icon: 'mode_edit', subList: FIRST_CHILD },
		{ label: 'Nested item Two', icon: false, subList: SECOND_CHILD },
		{ label: 'Nested item Three', icon: false, subList: THIRD_CHILD },
		{ label: 'Nested item Four', icon: 'mode_edit' },
	];
	return (
		<div style={{ height: '350px' }}>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">Right click to see the menu</div>
			</ContextMenuTrigger>
			<ContextMenuList
				id="same_unique_identifier"
				onItemSelect={handleClick}
				items={items}
				styleListContainer={{
					width: '228px',
				}}
			>
			</ContextMenuList>
		</div>
	);
}