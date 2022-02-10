import React, { useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu, Label } from '../';
import { Primary } from '@storybook/addon-docs/blocks';
import { RadioGroup } from '../../Radio-group';
import { FormControl } from '../../Form-control';
import { Slider } from '../../Slider';
import { Radio } from '../../Radio';
export default {
	title: 'Drupal/Overlays/ContextMenu/CustomComponents',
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
				<div className="well">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
					et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</div>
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
	const [value, setValue] = useState<any>("1");
	const [valueSlider, setValueSlider] = useState([30]);
	return (
		<div style={{ height: '350px' }}>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">Right click to see the menu</div>
			</ContextMenuTrigger>

			<ContextMenu id="same_unique_identifier">
				<div className="my-m px-s">
					<label for="radio-selectors" className="text-semibold mt-s mb-m d-block">Select an option</label>
					<RadioGroup
						name="option"
						value={value}
						onChange={(e: any) => { setValue(e.target.value); console.log(e.target.value) }}
						id="radio-selectors"
					>
						<Radio className="w-100" value="1" description="Optional text">
							Long radio-group item label
						</Radio>
						<Radio className="w-100" value="2" description="Optional text">
							Radio label
						</Radio>
						<Radio className="w-100" value="4">Radio label</Radio>
					</RadioGroup>
				</div>
				<div className="my-s">
					{/* <FormControl label="Select a value"> */}
					<label for="slider-selector" className="text-semibold mt-s mb-s ml-s d-block">Select a value</label>
					<Slider
						id="slider-selector"
						min={0}
						max={100}
						value={valueSlider}
						onChange={({ value }) => value && setValueSlider(value)}
					/>
					{/* </FormControl> */}
				</div>
			</ContextMenu>
		</div>
	);
};