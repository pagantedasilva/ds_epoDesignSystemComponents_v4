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
		control: { type: 'boolean' },
	},
	enableSearch: {
		table: { category: 'Theme and layout' },
		control: { type: 'boolean' },
	},
	showActiveToggle: {
		description: 'Manage the visibility of the toggle to activate/deactivate shortcuts. Available when viewMode is "update".',
		table: { category: 'Theme and layout' },
		control: { type: 'boolean' },
		defaultValue: true,
	}
};

