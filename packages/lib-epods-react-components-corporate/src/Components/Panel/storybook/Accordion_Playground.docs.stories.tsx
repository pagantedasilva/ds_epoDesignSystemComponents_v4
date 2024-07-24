import React from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { PanelAccordion } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';
import { Accordion } from '../../../../../lib-epods-react-components/lib/Components/Accordion/index';
import { StatefulPanelAccordion } from '../PanelAccordion';

export default {
	title: 'Information/Panel/Accordion',
	component: PanelAccordion,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({ ...args }: PanelProps) => {
	return (
		<div
			className="p-m my-0"
			style={{
				maxWidth: '876px',
			}}
		>
			<StatefulPanelAccordion {...args} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanelAccordion>

			<Accordion>
				<PanelAccordion {...args} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
					<PlaceholderComponent className="mt-0 mb-0" />
				</PanelAccordion>
				<PanelAccordion {...args} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
					<PlaceholderComponent className="mt-0 mb-0" />
				</PanelAccordion>
			</Accordion>
		</div>
	);
};
