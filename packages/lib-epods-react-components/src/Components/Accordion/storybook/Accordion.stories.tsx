import React from 'react';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Accordion } from '..';
import { Panel, StatefulPanel } from '../../Panel';

export default {
	title: 'Experimental/Accordion',
	component: Accordion,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {},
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
export const Base = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)}>
				<Panel accordionList title="Panel 1">
					Content 1
				</Panel>
				<Panel accordionList title="Panel 2">
					Content 2
				</Panel>
				<Panel accordionList title="Panel 3">
					Content 3
				</Panel>
			</Accordion>
		</div>
	);
};
export const Multiple = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={false}>
				<StatefulPanel accordionList title="Panel 1">
					Content 1
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 2">
					Content 2
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 3">
					Content 3
				</StatefulPanel>
			</Accordion>
		</div>
	);
};
