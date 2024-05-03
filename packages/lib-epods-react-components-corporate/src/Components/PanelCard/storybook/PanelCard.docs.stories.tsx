import React from 'react';
import { PanelCard } from '..';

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
		},},
};

export const _Playground = (args) => {
	return (
		<PanelCard {...args}>
			Hola
		</PanelCard>
	);
};