import React from 'react';

import { DocBadge as Badge, IPropTypes } from './BadgeDoc';
import '@epo/css-framework-alpha/lib/index.min.css';

export default {
	title: 'Components/Information/Badge',
	component: Badge,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		theme: { table: { category: 'Theming and content' } },
		children: { table: { category: 'Theming and content' } },
		ariaLabel: { table: { category: 'Element attributes' } },
		ariaLabelledby: { table: { category: 'Element attributes' } },
		className: { table: { category: 'Element attributes' } },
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
				component:
					'Badges provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.',
			},
		},
	},
};
export const Info = ({ children = 50, ...args }: IPropTypes) => {
	return (<>
		<Badge {...args}>{children}</Badge>
	</>)
};
export const Themes = ({ children = 'Badge', ...args }: IPropTypes) => {
	return (<>
		<Badge className="mr-l" theme="red">5</Badge> 
		<Badge className="mr-l" theme="green">20</Badge> 
		<Badge className="mr-l" theme="grey">400</Badge>
		<Badge >5000</Badge>
	</>)
};
