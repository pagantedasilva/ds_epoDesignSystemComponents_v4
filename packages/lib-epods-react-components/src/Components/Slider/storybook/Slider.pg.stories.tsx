import React from 'react';
import { DocSlider as Slider, IPropTypes } from './SliderDoc';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Slider',
	component: Slider,
	argTypes: {
		kind: { table: { category: 'Theme and layout' }, options: ['circle', 'default'] },
		disabled: { table: { category: 'Theme and layout' } },
		value: { table: { disable: true } },
		min: { table: { category: 'Control' }, defaultValue: 0 },
		max: { table: { category: 'Control' }, defaultValue: 10 },
		step: { table: { category: 'Control' }, defaultValue: 1 },
		onChange: { table: { disable: true } },
		onFinalChange: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ ...args }: IPropTypes) => {
	const [value, setValue] = React.useState([5]);
	return (
		<div className="p-m">
			<Slider
				{...args}
				value={value}
				onChange={({ value }) => value && setValue(value)}
				onFinalChange={({ value }) => setValue(value)}
			/>
		</div>
	);
};
