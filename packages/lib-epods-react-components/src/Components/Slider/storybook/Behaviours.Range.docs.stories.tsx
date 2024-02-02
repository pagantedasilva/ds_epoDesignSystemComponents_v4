import React from 'react';
import { Slider } from './SliderDoc';

export default {
	title: 'Forms/Slider/Behaviours/Range',
	component: Slider,
};

export const Range = (args: any) => {
	const [value, setValue] = React.useState([15, 35]);
	return (
		<Slider
			{...args}
			value={value}
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};
