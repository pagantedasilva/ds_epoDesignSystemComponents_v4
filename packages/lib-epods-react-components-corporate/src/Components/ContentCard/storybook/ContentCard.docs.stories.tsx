import React from 'react';
import { ContentCard } from '..';
import { Button } from '@epo/epods-react-components-neutral/src/Components';

export default {
	title: 'Information/Content Card',
	component: ContentCard,
	argTypes: {
		headerIcon: {
			description: 'Icon for the header',
			table: {
				category: 'Layout',
			},
			defaultValue: 'info',
		},
		
		header: { table: { disable: false } },
		footer: { table: { disable: false } },
		overrides: { table: { disable: false } },
	},
};

const Footer = <Button theme="secondary" iconBefore='arrow_forward'>Card Action 1</Button>

export const _Playground = ({ cardTag = "Page", footer = Footer, ...args }: any) => {
	return (
		<ContentCard {...args}>
			
		</ContentCard>
	);
};