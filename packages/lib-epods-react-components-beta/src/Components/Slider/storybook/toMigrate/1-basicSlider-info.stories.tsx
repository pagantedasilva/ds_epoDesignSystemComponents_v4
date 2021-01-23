import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Slider',
};
storiesOf('Form/Slider', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const [value, setValue] = React.useState([30]);
			return (
				<Slider
					min={0} max={100}
					value={value}
					onChange={({ value }) => value && setValue(value)}
				/>
			);
		};`,
		},
	})
	.add('Slider', () => {
		return (
			<StyletronProvider value={engine}>
				<SliderExample min={0} max={100} value={[30]} />
			</StyletronProvider>
		);
	});
