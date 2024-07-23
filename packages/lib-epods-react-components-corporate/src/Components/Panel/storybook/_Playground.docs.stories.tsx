import React from 'react';

import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { StatefulPanel } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';
import { MIcon } from '../../../../../lib-epods-react-components/lib/Components/Icon/index';

export default {
	title: 'Information/Panel',
	component: StatefulPanel,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({
	title = 'Panel header',
	expanded = true,
	onClick,
	onKeyDown,
	...args
}: PanelProps) => {
	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '250px',
			}}
		>
			<StatefulPanel {...args}>
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanel>
		</div>
	);
};
