import React from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { PanelAccordion } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Accordion',
	component: PanelAccordion,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const Multiple = ({ ...args }: PanelProps) => {
	const renderAccordion = () => (
		<div className="mb-s">
			<PanelAccordion {...args} title="Accordion Title">
				<PlaceholderComponent className="mt-0 mb-0" />
			</PanelAccordion>
		</div>
	);

	return (
		<div
			className="p-m my-0"
			style={{
				maxWidth: '876px',
			}}
		>
			<PanelAccordion {...args} title="Accordion Title" headerBackground="var(--epods--panel-header-bg)">
				{Array(5).fill(renderAccordion())}
			</PanelAccordion>
		</div>
	);
};
