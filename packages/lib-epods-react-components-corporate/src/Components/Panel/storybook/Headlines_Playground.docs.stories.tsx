import React from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { PanelHeadlines } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Headlines',
	component: PanelHeadlines,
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
				width: '876px',
				height: '132px',
			}}
		>
			<PanelHeadlines
				{...args}
				header="Headline 3"
				subtitle="Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</PanelHeadlines>
		</div>
	);
};
