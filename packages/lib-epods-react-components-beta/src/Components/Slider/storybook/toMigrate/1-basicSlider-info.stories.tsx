import React from 'react';
import { storiesOf } from '@storybook/react';

import SliderExample from './SliderExample';


export default {
	title: 'toMigrate/Slider',
};
storiesOf('ToMigrate/Form/Slider', module)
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
			<>
				<SliderExample min={0} max={100} value={[30]} />
			</>
		);
	});
