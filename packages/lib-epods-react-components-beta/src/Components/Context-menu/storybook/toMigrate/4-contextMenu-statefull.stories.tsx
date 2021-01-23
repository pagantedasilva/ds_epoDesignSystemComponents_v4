import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { ContextMenu, ContextMenuTrigger } from '../../';
import { RadioGroup } from '../../../Radio-group';
import { Slider } from '../../../Slider';

export default {
	title: 'ContextMenu',
	component: ContextMenu,
};

const ContextMenuDemo = () => {
	const [value, setValue] = useState<any>(null);
	const [valueSlider, setValueSlider] = useState([30]);
	return (
		<>
			<ContextMenuTrigger id="same_unique_identifier">
				<div className="well">Right click to see the menu</div>
			</ContextMenuTrigger>

			<ContextMenu id="same_unique_identifier">
				<RadioGroup
					label="Label:"
					name="option"
					items={[
						{ label: 'label 001', value: '1' },
						{ label: 'label 002', value: '2' },
					]}
					value={value}
					onChange={e => setValue(e.target.value)}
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

storiesOf('Experimental/ContextMenu', module)
	.addParameters({
		info: { disable: false, propTables: [ContextMenu], inline: false },
	})
	.add('ContextMenu custom components', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', height: '400px', backgroundColor: 'grey' }}>
				<ContextMenuDemo></ContextMenuDemo>
			</div>
		</StyletronProvider>
	));
