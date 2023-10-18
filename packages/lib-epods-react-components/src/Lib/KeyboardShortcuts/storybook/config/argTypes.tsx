import React from 'react';

export const argTypes = {
	title: {
		table: { category: 'Theme and layout' },
		control: { type: 'text' },
	},
	offset: {
		table: { category: 'Theme and layout' },
		control: { type: 'text' },
	},
	viewMode: {
		description: '',
		table: { category: 'Theme and layout' },
		control: { type: 'select' },
		options: ['update', 'read'],
	},
	enableShortcutsActions: {
		table: { category: 'Theme and layout' },
		control: { type: 'boolean' },},
	enableSearch: {
		table: { category: 'Theme and layout' },
		control: { type: 'boolean' },}
};
