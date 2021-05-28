import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Toggle',
	component: Toggle,
	argTypes: {
		checked: { table: { disable: true } },
		disabled: { table: { category: 'Status' } },
		error: { table: { category: 'Status' } },
		children: { table: { disable: true } },
		labelPlacement: { table: { category: 'Content' } },
		autoFocus: { table: { disable: true } },
		required: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onMouseDown: { table: { disable: true } },
		onMouseUp: { table: { disable: true } },
		onMouseEnter: { table: { disable: true } },
		onMouseLeave: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		inputRef: { table: { disable: true } },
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

export const PlaygroundLite = (args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<div className="p-m">
			<Toggle {...args} checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
				Toggle label
			</Toggle>
		</div>
	);
};
