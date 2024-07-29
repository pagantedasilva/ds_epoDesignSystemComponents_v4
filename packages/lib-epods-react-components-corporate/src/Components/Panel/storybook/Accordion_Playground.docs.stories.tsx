import React from 'react';
import { Accordion } from '../../../../../lib-epods-react-components/lib/Components/Accordion/index';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { PanelAccordion } from '../index';
import { StatefulPanelAccordion } from '../PanelAccordion';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Accordion',
	component: PanelAccordion,
	argTypes: {
		accordion: { table: { category: 'Layout' }, control: { type: 'boolean' }, defaultValue: true },
		...argTypes,
	},
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({ accordion, ...args }: { accordion: boolean; args: PanelProps }) => {
	return (
		<div
			className="p-m my-0"
			style={{
				maxWidth: '876px',
			}}
		>
			<StatefulPanelAccordion {...args} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
				<Accordion
					onChange={({ expanded }: any) => console.log(`Accordion expanded value=${expanded}`)}
					accordion={accordion}
				>
					<PanelAccordion {...args} className="my-s" title="Accordion Title">
						<PlaceholderComponent className="mt-0 mb-0" />
					</PanelAccordion>
					<PanelAccordion {...args} className="my-s" title="Accordion Title">
						<PlaceholderComponent className="mt-0 mb-0" />
					</PanelAccordion>
					<PanelAccordion {...args} className="my-s" title="Accordion Title">
						<PlaceholderComponent className="mt-0 mb-0" />
					</PanelAccordion>
				</Accordion>
			</StatefulPanelAccordion>
		</div>
	);
};
