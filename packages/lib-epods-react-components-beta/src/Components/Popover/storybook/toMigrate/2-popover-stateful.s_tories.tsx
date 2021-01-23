import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Popover } from '../../';
import { Slider } from '../../../Slider';
import { RadioGroup } from '../../../Radio-group';
import { Button } from '../../../Button';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: Popover,
};

const PopoverDemo = () => {
	const [value, setValue] = useState<any>(null);
	const [valueSlider, setValueSlider] = useState([30]);

	return (
		<Popover
			isOpen={true}
			placement={PLACEMENT.left}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
			content={() => (
				<div style={{ padding: '20px' }}>
					<RadioGroup
						label="Label:"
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
				</div>
			)}
		>
			<Button theme="primary">Click me</Button>
		</Popover>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover stateful components', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
