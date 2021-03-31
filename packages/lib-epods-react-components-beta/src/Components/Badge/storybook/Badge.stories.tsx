import React from 'react';

import { DocBadge as Badge, IPropTypes } from './BadgeDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Information/Badge',
	component: Badge,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		children: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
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
export const Info = ({ children = 50, ...args }: IPropTypes) => {
	return (
		<>
			<Badge {...args}>{children}</Badge>
		</>
	);
};
export const Themes = ({ children = 'Badge', ...args }: IPropTypes) => {
	return (
		<>
			<Badge className="mr-l" theme="red">
				5
			</Badge>
			<Badge className="mr-l" theme="green">
				20
			</Badge>
			<Badge className="mr-l" theme="grey">
				400
			</Badge>
			<Badge>5000</Badge>
		</>
	);
};
