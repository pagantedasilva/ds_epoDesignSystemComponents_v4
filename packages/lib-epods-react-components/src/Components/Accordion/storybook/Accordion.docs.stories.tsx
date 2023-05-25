import React from 'react';
import { Accordion } from '..';
import { Panel } from '../../Panel';

export default {
	title: 'Experimental/Accordion/Demo',
	component: Accordion,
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

export const Demo = ({ accordion, onChange, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Accordion onChange={({ expanded }: any) => console.log(`Accordion expanded value=${expanded}`)} accordion={accordion} {...args}>
				<Panel title="Panel 1">Content 1</Panel>
				<Panel title="Panel 2">Content 2</Panel>
				<Panel title="Panel 3">Content 3</Panel>
			</Accordion>
		</div>
	);
};

export const AccordionProps = ({ accordion, onChange, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Accordion
				size="compact"
				rounded="rounded-lg"
				onChange={({ expanded }: any) => console.log(expanded)}
				accordion={accordion}
				chevronPlacement="right"
				{...args}
			>
				<Panel title="Panel 1">Content 1</Panel>
				<Panel title="Panel 2" hideHorizontalSpacing hideVerticalSpacing>
					<Accordion
						size="mini"
						onChange={({ expanded }: any) => console.log(expanded)}
						accordion={accordion}
						{...args}
						secondLevel
						chevronPlacement="left"
					>
						<Panel title="Panel 2.1" secondLevel>
							Content 1
						</Panel>
						<Panel chevronPlacement="right" theme="positive" title="Panel 2.2">
							Content 2
						</Panel>
						<Panel title="Panel 2.3">Content 3</Panel>
					</Accordion>
				</Panel>
				<Panel title="Panel 3">Content 3</Panel>
			</Accordion>
		</div>
	);
};
