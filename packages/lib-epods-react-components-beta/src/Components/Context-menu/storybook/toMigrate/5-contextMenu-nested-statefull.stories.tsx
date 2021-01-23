import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from '../../';
import { Slider } from '../../../Slider';

export default {
	title: 'ContextMenu',
	component: ContextMenu,
};

const ContextMenuDemo = () => {
	const [valueSlider, setValueSlider] = useState([30]);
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
					<div style={{ padding: '20px' }}>
						<Slider
							min={0}
							max={100}
							value={valueSlider}
							onChange={({ value }) => value && setValueSlider(value)}
						/>
					</div>
				</SubMenu>
			</ContextMenu>
		</>
	);
};

storiesOf('Experimental/ContextMenu', module)
	.addParameters({
		info: { disable: false, propTables: [ContextMenu], inline: false },
	})
	.add('ContextMenu statefull nested components', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', height: '400px' }}>
				<ContextMenuDemo></ContextMenuDemo>
			</div>
		</StyletronProvider>
	));
