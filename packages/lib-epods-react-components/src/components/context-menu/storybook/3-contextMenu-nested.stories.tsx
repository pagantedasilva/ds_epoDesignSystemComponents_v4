import React, { useRef, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-contextMenu-info.stories';
import { Button, ContextMenu, ContextMenuTrigger, Input, MenuItem, SubMenu } from 'index';
import { Block } from 'baseui/block';
import { Client as Styletron } from 'styletron-engine-atomic';
import { PLACEMENT } from 'baseui/popover';
import { Theme } from 'themes/epo';
import { BaseProvider } from 'baseui';

export default {
	title: 'ContextMenu',
	component: ContextMenu,
};

const ContextMenuDemo = () => {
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
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					Menu Item 2
				</MenuItem>
				<SubMenu title="A SubMenu">
					<MenuItem onClick={handleClick} data={{ item: 'subitem 1' }}>
						SubItem 1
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
};

storiesOf('Experimental/ContextMenu/Examples', module)
	.addParameters({
		info: { disable: false, propTables: [ContextMenu], inline: false },
	})
	.add('ContextMenu nested components', () => (
		<div style={{ width: '400px', height: '400px' }}>
			<ContextMenuDemo></ContextMenuDemo>
		</div>
	));
