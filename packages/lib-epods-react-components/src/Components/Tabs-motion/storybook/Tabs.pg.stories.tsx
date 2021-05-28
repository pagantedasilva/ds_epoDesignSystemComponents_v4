import React, { useState } from 'react';
import { DocTabs as Tabs, IPropTypes } from './TabsMotionDoc';
import '@epo/css-framework/lib/index.min.css';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Tab } from '../../Tab-motion';
import { MIcon } from '../../Icon';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Tabs',
	component: Tabs,
	argTypes: {
		disabled: { table: { category: 'Theme and layout' } },
		reverse: { table: { category: 'Theme and layout' } },
		headerColor: { table: { category: 'Theme and layout' } },
		fill: { table: { category: 'Theme and layout' } },
		orientation: { table: { category: 'Theme and layout' } },
		arrows: { table: { category: 'Theme and layout' } },
		children: { table: { disable: true } },
		items: { table: { disable: true } },
		activeKey: { table: { disable: true } },
		initTab: { table: { category: 'Control' } },
		activateOnFocus: { table: { category: 'Control' } },
		onChange: { table: { disable: true } },
		renderAll: { table: { disable: true } },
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

export const PlaygroundLite = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<div className="p-m">
			<Tabs {...args}>
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 3
				</Tab>
			</Tabs>
		</div>
	);
};
