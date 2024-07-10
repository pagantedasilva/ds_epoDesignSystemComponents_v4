import React from 'react';

export const argTypes = {
	size: {
		description: 'Defines the size variant of the component',
		defaultValue: undefined,
		name: (
			<>
				<h5 className="m-0 mb-xs">size</h5>
				{/* <div>
					<span className="table-tag">v3.0</span>
				</div> */}
			</>
		),
		table: {
			category: 'Theme',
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
			options: ['compact', 'default', 'large'],
		},
	},
};
