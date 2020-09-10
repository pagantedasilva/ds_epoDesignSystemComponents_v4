import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-slider-' });
import { withKnobs } from '@storybook/addon-knobs';
import { DocSlider } from '../doc';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
<<<<<<< HEAD
storiesOf('Form/Slider', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocSlider],
		inline: true,
		source: false,
		text: `
=======
storiesOf('Slider', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocSlider],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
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
	.add('Slider base', () => {
		return (
			<StyletronProvider value={engine}>
				<SliderExample min={0} max={100} value={[30]} />
			</StyletronProvider>
		);
	});
