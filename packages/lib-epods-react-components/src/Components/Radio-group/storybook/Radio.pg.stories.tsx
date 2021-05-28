import React, { useState } from 'react';

import { DocRadioGroup as RadioGroup, IPropTypes } from './RadioDoc';
import '@epo/css-framework/lib/index.min.css';
import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Radio-group',
	component: RadioGroup,
	argTypes: {
		disabled: { table: { category: 'Theming and layout' } },
		error: { table: { category: 'Theming and layout' } },
		required: { table: { disable: true } },
		align: { table: { category: 'Theming and layout' } },
		children: { table: { disable: true } },
		items: { table: { disable: true } },
		value: { table: { disable: true } },
		autoFocus: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onMouseEnter: { table: { disable: true } },
		onMouseLeave: { table: { disable: true } },
		legend: { table: { disable: true } },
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
	const [value, setValue] = useState('1');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};
	return (
		<div className="p-m">
			<div style={{ minWidth: 500 }}>
				<RadioGroup
					{...args}
					name="option"
					items={[
						{
							label: 'label 001',
							value: '1',
							description: 'A description.',
						},
						{
							label: 'label 002',
							value: '2',
							description: 'A medium description.',
						},
						{
							label: 'label 003',
							value: '3',
						},
					]}
					value={args.value || value}
					onChange={radioHandler}
				></RadioGroup>
			</div>
		</div>
	);
};
