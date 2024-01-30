import React from 'react';
import { Slider } from './SliderDoc';

export default {
	title: 'Forms/Slider/Behaviours/Circle Mode Disabled',
	component: Slider,
};

export const CircleModeDisabled = (args) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			kind="circle"
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};
