import React from 'react';

import '@epo/css-framework-alpha/lib/index.min.css';
import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from '../';

export default {
	title: 'Overlays/ContextMenu',
	component: ContextMenu,
	argTypes: {},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export function info() {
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
				<MenuItem icon="create" onClick={handleClick} data={{ item: 'item 1' }}>
					Menu Item 1
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					Menu Item 2
				</MenuItem>
				<MenuItem divider />
				<MenuItem onClick={handleClick} data={{ item: 'item 3' }}>
					Menu Item 3
				</MenuItem>
			</ContextMenu>
		</>
	);
}

export function nested() {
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
					Menu Item 1
				</MenuItem>
				<MenuItem icon="warning" onClick={handleClick} data={{ item: 'item 2' }}>
					Menu Item 2 Menu Item 2 Menu Item 2 Menu Item 2
				</MenuItem>
				<SubMenu title="A SubMenu A SubMenu A SubMenu A SubMenu A SubMenus">
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						SubItem 1 SubItem 1 SubItem 1 SubItem 1 SubItem 1
					</MenuItem>
					<SubMenu title="Another SubMenu">
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 1' }}>
							SubSubItem 1
						</MenuItem>
						<MenuItem onClick={handleClick} data={{ item: 'subsubitem 2' }}>
							SubSubItem 2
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
					<MenuItem onClick={handleClick} data={{ item: 'subitem 2' }}>
						SubItem 2
					</MenuItem>
				</SubMenu>
			</ContextMenu>
		</>
	);
}
