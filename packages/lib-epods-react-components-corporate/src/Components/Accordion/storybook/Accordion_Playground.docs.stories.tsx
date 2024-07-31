import React from 'react';
import { Accordion, AccordionProps } from '../';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Panel } from '../../Panel';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Accordion/Playground',
	component: Accordion,
	argTypes: {
		accordion: { table: { category: 'Layout' }, control: { type: 'boolean' }, defaultValue: true },
		...argTypes,
	},
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({ ...args }: { args: AccordionProps }) => {
	return (
		<div
			className="p-m my-0"
			style={{
				maxWidth: '876px',
			}}
		>
			<Accordion
				{...args}
				onChange={({ expanded }: any) => console.log(`Accordion expanded value=${expanded}`)}
				accordion={args.accordion}
				chevronPlacement='right'
			>
				<Panel className="my-s" title="Accordion Title">
					<PlaceholderComponent className="mt-0 mb-0" />
				</Panel>
				<Panel className="my-s" title="Accordion Title">
					<PlaceholderComponent className="mt-0 mb-0" />
				</Panel>
				<Panel className="my-s" title="Accordion Title">
					<PlaceholderComponent className="mt-0 mb-0" />
				</Panel>
			</Accordion>
		</div>
	);
};
