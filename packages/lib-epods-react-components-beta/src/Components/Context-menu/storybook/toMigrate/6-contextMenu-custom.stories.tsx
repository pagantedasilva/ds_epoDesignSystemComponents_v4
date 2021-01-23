import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from '../../';
import { Slider } from '../../../Slider';
import { Panel } from '../../../Panel';
import { Accordion } from '../../../Accordion';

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
			<Accordion onChange={({ expanded }: any) => console.log(expanded)}>
				<Panel title="Panel 1">
					<ContextMenuTrigger id="same_unique_identifier">Right Click 1</ContextMenuTrigger>
				</Panel>
				<Panel title="Panel 2">
					<ContextMenuTrigger id="same_unique_identifier_2">Right Click 2</ContextMenuTrigger>
				</Panel>
			</Accordion>

			<ContextMenu id="same_unique_identifier">
				<MenuItem onClick={handleClick} data={{ item: 'item 1' }}>
					Menu Item 1
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					Menu Item 2
				</MenuItem>
				<SubMenu title="A SubMenu">
					<Slider
						min={0}
						max={100}
						value={valueSlider}
						onChange={({ value }) => value && setValueSlider(value)}
					/>
				</SubMenu>
			</ContextMenu>
			<ContextMenu id="same_unique_identifier_2">
				<MenuItem onClick={handleClick} data={{ item: 'item 1' }}>
					Menu Item 3
				</MenuItem>
				<MenuItem onClick={handleClick} data={{ item: 'item 2' }}>
					Menu Item 4
				</MenuItem>
			</ContextMenu>
		</>
	);
};

storiesOf('Experimental/ContextMenu', module)
	.addParameters({
		info: { disable: false, propTables: [ContextMenu], inline: false },
	})
	.add('ContextMenu custom components', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<ContextMenuDemo></ContextMenuDemo>
			</div>
		</StyletronProvider>
	));
