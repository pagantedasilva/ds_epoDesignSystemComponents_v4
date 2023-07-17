import React from 'react';

export const argTypes = {
	title: {
		table: { category: 'Theme and layout' },
		control: { type: 'text' },
	},
	viewMode: {
		description: '',
		table: { category: 'Theme and layout' },
		control: { type: 'select' },
		options: ['update', 'read'],
	},
	isOpen: {
		description: '',
		table: {
			category: 'State',
			type: {
				summary: 'Boolean',
			},
			disable: true,
		},
		control: { type: 'boolean' },
	},
	showBackdrop: {
		description: '',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
		},
		control: { type: 'boolean' },
	},
};
