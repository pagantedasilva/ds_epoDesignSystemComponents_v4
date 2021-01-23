import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { StatefulPopover } from '../../';
import { RadioGroup } from '../../../Radio-group';
import { Slider } from '../../../Slider';
import { Button } from '../../../Button';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: StatefulPopover,
};

const PopoverDemo = () => {
	const [value, setValue] = useState<any>(null);
	const [valueSlider, setValueSlider] = useState([30]);

	return (
		<>
			<StatefulPopover
				isOpen={true}
				placement={PLACEMENT.left}
				returnFocus
				// eslint-disable-next-line jsx-a11y/no-autofocus
				autoFocus
				content={({ close }) => (
					<div style={{ padding: '20px', width: '200px' }}>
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
						<Button onClick={close}>Send</Button>
					</div>
				)}
			>
				<Button theme="primary">Click me</Button>
			</StatefulPopover>
		</>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [StatefulPopover], inline: false },
	})
	.add('Popover subcomponents', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
