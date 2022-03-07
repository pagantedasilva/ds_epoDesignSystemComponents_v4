import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Spinner, SpinnerProps } from '../index';

export default {
	title: 'Information/Spinner',
	component: Spinner,
	argTypes: {
		presetSize: { table: { category: 'Theming and size' } },
		theme: { table: { category: 'Theming and size' } },
		size: { table: { category: 'Theming and size' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: SpinnerProps) => {
	return <Spinner {...args}  />;
};

export const Themes = (args: SpinnerProps) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'space-between', width: '300px' }}>
			<Spinner {...args} theme="default" />
			<Spinner {...args} theme="warning" />
			<Spinner {...args} theme="success" />
			<Spinner {...args} theme="error" />
		</div>
	);
};

export const Sizes = (args: SpinnerProps) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'space-between', width: '300px' }}>
			<Spinner {...args} size="small" />
			<Spinner {...args} size="medium" />
			<Spinner {...args} size="large" />
		</div>
	);
};

export const Custom = (args: SpinnerProps) => {
	return <Spinner customSize="20px" customWidth="10px" customTrackColor="purple" customActiveColor="#ffe0e0" {...args} />;
};
