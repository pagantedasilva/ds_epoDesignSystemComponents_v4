import React from 'react';

import { DocBadge as Badge, IPropTypes } from './BadgeDoc';
import '@epo/css-framework-alpha/lib/index.min.css';

export default {
	title: 'Information/Badge',
	component: Badge,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		theme: { table: { category: 'Theming and content' } },
		children: { table: { category: 'Theming and content' } },
		id: { table: { category: 'Generic attributes' } },
		className: { table: { category: 'Generic attributes' } },
		HtmlKey: { table: { category: 'Generic attributes' } },
		HtmlRef: { table: { category: 'Generic attributes' } },
		HtmlTitle: { table: { category: 'Generic attributes' } },
		'aria-attr': { table: { category: 'Generic attributes' } },
		'data-attr': { table: { category: 'Generic attributes' } },
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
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
