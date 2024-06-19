import React from 'react';

export const argTypes = {
	defaultIsExpanded: {
		description: 'Component is open by default',
		defaultValue: false,
		name: (
			<>
				<h5 className="m-0 mb-xs">defaultIsExpanded</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'boolean',
			},
			defaultValue: {
				summary: "false",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'boolean',	
		},
	},
	defaultSizeIndex: {
		description: 'Sets the index of the default size from containerSizes array',
		defaultValue: false,
		name: (
			<>
				<h5 className="m-0 mb-xs">defaultSizeIndex</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'number',
			},
			defaultValue: {
				summary: "0",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'number',	
		},
	},
	story: {
        description: 'Storybook description',
        table: {
			disable: true,
            category: 'Events',
            type: {
                summary: '(item) => any) | undefined',
            },
        }
    },
};
