import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Accordion } from '..';
import { Panel, StatefulPanel } from '../../Panel';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Panel as ViewPanel } from 'baseui/accordion';

export default {
	title: 'Experimental/Accordion Demo',
	component: Accordion,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		accordion: { table: { category: 'Layout' }, control: { type: 'boolean' } },
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const AccordionDemo = ({ accordion, onChange, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={accordion} {...args}>
				<Panel title="Panel 1">
					Content 1
				</Panel>
				<Panel title="Panel 2">
					Content 2
				</Panel>
				<Panel title="Panel 3">
					Content 3
				</Panel>
			</Accordion>
		</div>
	);
};
