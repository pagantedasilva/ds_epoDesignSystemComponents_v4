import React from 'react';
import { PanelCard, PanelCardProps } from '..';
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
	},
};

const Footer = <Button theme="secondary" iconBefore='arrow_forward'>Card Action 1</Button>

export const _Playground = ({ header = "Card title", headerIcon = "info", footer = Footer, ...args}: PanelCardProps) => {
	const [css] = useStyletron();
	return (
		<PanelCard className={css({backgroundColor: "red"})} header={header} headerIcon={headerIcon} footer={footer} {...args}>
			<div>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
		</PanelCard>
	);
};