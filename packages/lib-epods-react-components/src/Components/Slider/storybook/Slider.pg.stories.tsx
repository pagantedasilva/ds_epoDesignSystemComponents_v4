import React from 'react';
import { DocSlider as Slider, IPropTypes } from './SliderDoc';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Slider',
	component: Slider,
	argTypes: {
		kind: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		value: { table: { disable: true } },
		min: { table: { category: 'Control' } },
		max: { table: { category: 'Control' } },
		step: { table: { category: 'Control' } },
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
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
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
	const [value, setValue] = React.useState([85]);
	return (
		<div className="p-m">
			<Slider
				{...args}
				min={56}
				max={1000}
				value={value}
				onChange={({ value }) => value && setValue(value)}
				onFinalChange={({ value }) => setValue(value)}
			/>
		</div>
	);
};
