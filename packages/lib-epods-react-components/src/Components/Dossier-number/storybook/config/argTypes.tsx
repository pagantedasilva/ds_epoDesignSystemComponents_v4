import React from 'react';

export const argTypes = {
	headerList: {
		description: 'Render the header of the list',
		defaultValue: "Recently opened",
		name: (
			<>
				<h5 className="m-0 mb-xs">headerList</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'ReactNode',
			},
			defaultValue: {
				summary: "Recently opened",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'ReactNode',
		},
	},
	inputPlaceholder: {
		description: 'Input placeholder text',
		defaultValue: "Search for dossier",
		name: (
			<>
				<h5 className="m-0 mb-xs">inputPlaceholder</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "Search for dossier",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',
		},
	},
	size: {
		description: 'Defines the size of the component',
		defaultValue: undefined,
		name: (
			<>
				<h5 className="m-0 mb-xs">size</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'String',
			},
			defaultValue: {
				summary: 'default',
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'select',
			options: ['mini', 'compact', 'default'],
		},
	},
};

// summary: "'bottomLeft' | 'auto' | 'topLeft' | 'top' | 'topRight' | 'rightTop' | 'right' | 'rightBottom' | 'bottomRight' | 'bottom' | 'leftBottom' | 'left' | 'leftTop'",
