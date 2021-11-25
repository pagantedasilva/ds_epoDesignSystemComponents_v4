import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IPropTypes } from './SpinnerDoc';

import { Spinner } from '../index';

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

export const Info = (args: IPropTypes) => {
	return <Spinner {...args} />;
};

export const Themes = (args: IPropTypes) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'space-between', width: '300px' }}>
			<Spinner {...args} theme="default" />
			<Spinner {...args} theme="warning" />
			<Spinner {...args} theme="error" />
			<Spinner {...args} theme="positive" />
		</div>
	);
};

export const PresetSize = ({ presetSize = 'large', ...rest }: IPropTypes) => {
	return <Spinner presetSize={presetSize} {...rest} />;
};

export const CustomSize = ({ size = '150px', ...rest }: IPropTypes) => {
	return <Spinner size={size} {...rest} />;
};
