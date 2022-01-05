import React, { useState } from 'react';

import {
	ContextMenu,
	ContextMenuList,
	ContextMenuTrigger,
	MenuItem,
	SubMenu,
	Label,
	SplitSubMenu,
	TagSubMenu,
} from '../';
import { RadioGroup } from '../../Radio-group';
import { Slider } from '../../Slider';

const initialTags = [
	{
		name: 'Tag 1',
		color: 'information',
	},
	{
		name: 'Tag 2',
		color: 'error',
	},
	{
		name: 'Tag 3',
		color: 'green',
	},
	{
		name: 'Tag 4',
		color: 'purple',
	},
	{
		name: 'Tag 1',
		color: 'information',
	},
	{
		name: 'Tag 2',
		color: 'error',
	},
	{
		name: 'Tag 3',
		color: 'green',
	},
	{
		name: 'Tag 4',
		color: 'purple',
	},
	{
		name: 'Tag 1',
		color: 'information',
	},
	{
		name: 'Tag 2',
		color: 'error',
	},
	{
		name: 'Tag 3',
		color: 'green',
	},
	{
		name: 'Tag 4',
		color: 'purple',
	},
	{
		name: 'Tag 1',
		color: 'information',
	},
	{
		name: 'Tag 2',
		color: 'error',
	},
	{
		name: 'Tag 3',
		color: 'green',
	},
	{
		name: 'Tag 4',
		color: 'purple',
	},
];

export default {
	title: 'Overlays/ContextMenu',
	component: ContextMenu,
	argTypes: {},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export function Info() {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<>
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
					<Label icon="mode_edit">Menu Item 1</Label>
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					<Label icon={false}>Menu Item 2</Label>
				</MenuItem>
				<MenuItem divider />
				<MenuItem onClick={handleClick} data={{ item: 'item 3' }}>
					<Label icon={false}>Menu Item 3</Label>
				</MenuItem>
			</ContextMenu>
		</>
	);
}

export function InfoList() {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
					et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</div>
			</ContextMenuTrigger>

			<ContextMenuList
				id="same_unique_identifier"
				onItemSelect={handleClick}
				items={[
					{ label: 'Item One', icon: 'mode_edit' },
					{ label: 'Item Two', icon: 'search' },
					{ label: 'Item Three', icon: false },
					{ label: 'Item Four', icon: false },
				]}
				styleListContainer={{
					width: '100%',
				}}
			/>
		</>
	);
}

export function Nested() {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};

	return (
		<>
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
				<SubMenu
					title={
						<Label icon="cloud_queue" submenu>
							Cloud (cloud cloud cloud cloud cloud cloud cloud)
						</Label>
					}
				>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Another SubMenu
							</Label>
						}
					>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Yet Another SubMenu
							</Label>
						}
					>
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
		</>
	);
}

export function NestedListWithComponents() {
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
		<>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
					et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</div>
			</ContextMenuTrigger>
			<ContextMenuList
				id="same_unique_identifier"
				onItemSelect={handleClick}
				items={items}
				styleListContainer={{
					width: '228px',
				}}
			>
				<RadioGroup
					name="option"
					items={[
						{ label: 'label 001', value: '1' },
						{ label: 'label 002', value: '2' },
					]}
					value={value}
					onChange={(e: any) => setValue(e.target.value)}
				></RadioGroup>
				<Slider
					min={0}
					max={100}
					value={valueSlider}
					onChange={({ value }) => value && setValueSlider(value)}
				/>
			</ContextMenuList>
		</>
	);
}

export const NestedComponents = (args: any) => {
	const [value, setValue] = useState<any>(null);
	const [valueSlider, setValueSlider] = useState([30]);
	return (
		<>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">Right click to see the menu</div>
			</ContextMenuTrigger>

			<ContextMenu id="same_unique_identifier">
				<RadioGroup
					name="option"
					items={[
						{ label: 'label 001', value: '1' },
						{ label: 'label 002', value: '2' },
					]}
					value={value}
					onChange={(e: any) => setValue(e.target.value)}
				></RadioGroup>
				<Slider
					min={0}
					max={100}
					value={valueSlider}
					onChange={({ value }) => value && setValueSlider(value)}
				/>
			</ContextMenu>
		</>
	);
};

export function NestedDisabled() {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<>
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
				<MenuItem onClick={handleClick} data={{ item: 'item 1' }} disabled>
					<Label icon="attachment">Attachment</Label>
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					<Label icon="delete">Delete (delete delete delete delete delete delete delete)</Label>
				</MenuItem>
				<MenuItem divider />
				<SubMenu
					title={
						<Label icon="cloud_queue" submenu>
							Cloud (cloud cloud cloud cloud cloud cloud cloud)
						</Label>
					}
				>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Another SubMenu
							</Label>
						}
					>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Yet Another SubMenu
							</Label>
						}
						disabled
					>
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
		</>
	);
}

export function Split() {
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<>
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
				<SplitSubMenu
					title={<Label icon="attachment">Attachment</Label>}
					onClick={handleClick}
					data={{ item: 'splitMenu 1' }}
				>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Another SubMenu
							</Label>
						}
					>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Yet Another SubMenu
							</Label>
						}
					>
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
				</SplitSubMenu>
				<SubMenu
					title={
						<Label icon="cloud_queue" submenu>
							Cloud (cloud cloud cloud cloud cloud cloud cloud)
						</Label>
					}
				>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Another SubMenu
							</Label>
						}
					>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Yet Another SubMenu
							</Label>
						}
						disabled
					>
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
		</>
	);
}

export function Tag() {
	const [tags, setTags] = useState(initialTags);
	const handleClick = (e: any, data: any) => {
		console.log(e, data);
	};
	return (
		<>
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
				<TagSubMenu tags={tags} onClick={handleClick} />
				<SubMenu
					title={
						<Label icon="cloud_queue" submenu>
							Cloud (cloud cloud cloud cloud cloud cloud cloud)
						</Label>
					}
				>
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						<Label icon="room">Room</Label>
					</MenuItem>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Another SubMenu
							</Label>
						}
					>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							<Label icon="label">Move file</Label>
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							<Label icon="label">Upload folder</Label>
						</MenuItem>
					</SubMenu>
					<SubMenu
						title={
							<Label icon={false} submenu>
								Yet Another SubMenu
							</Label>
						}
						disabled
					>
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
		</>
	);
}
