import React from 'react';
import { PanelCard, PanelCardBody, PanelCardFooter, PanelCardHeader, PanelCardProps } from '..';
import { Button } from '@epo/epods-react-components-neutral/src/Components';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

export default {
	title: 'Information/Panel Card',
	component: PanelCard,
	argTypes: {
		theme: {
			description: 'Defines the variant of the component',
			defaultValue: 'default',
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: 'String',
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'default',
					//detail: 'Something'
				},
			},
			type: {
				required: false,
			},
			control: {
				type: 'select',
				options: ['default', 'info'],
			},
		},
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

export const _Playground = ({ header = "Card title", headerIcon = "info", footer = Footer, ...args }: PanelCardProps) => {
	const [css] = useStyletron();
	return (
		<PanelCard {...args}>
			<PanelCardHeader headerIcon={headerIcon}>
				{header}
			</PanelCardHeader>
			<PanelCardBody>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
			</PanelCardBody>
			<PanelCardFooter>
				{footer}
			</PanelCardFooter>
		</PanelCard>
	);
};