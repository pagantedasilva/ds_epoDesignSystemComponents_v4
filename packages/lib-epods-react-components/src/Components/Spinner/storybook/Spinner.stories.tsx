import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IPropTypes } from './SpinnerDoc';

import { Spinner } from '../index';

export default {
	title: 'Experimental/Spinner',
	component: Spinner,
	argTypes: {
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

export const Warning = (args: IPropTypes) => {
	return <Spinner {...args} theme="warning" />;
};

export const Error = (args: IPropTypes) => {
	return <Spinner {...args} theme="error" />;
};

export const Positive = (args: IPropTypes) => {
	return <Spinner {...args} theme="positive" />;
};

export const CustomSize = ({ size = 200, ...rest }: IPropTypes) => {
	return <Spinner size={size} {...rest} />;
};
