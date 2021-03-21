import React from 'react';
import { DocSlider as Slider } from './SliderDoc';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Form/Slider',
	component: Slider,
	argTypes: {
		kind: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		value: { table: { category: 'Control' } },
		min: { table: { category: 'Control' } },
		max: { table: { category: 'Control' } },
		step: { table: { category: 'Control' } },
		onChange: { table: { category: 'Events' } },
		onFinalChange: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const DefaultDisabled = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const SliderRange = (args: any) => {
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

export const SliderRangeDisabled = (args: any) => {
	const [value, setValue] = React.useState([15, 35]);
	return (
		<Slider
			{...args}
			value={value}
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const Circle = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			kind="circle"
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const CircleDisabled = (args: any) => {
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
