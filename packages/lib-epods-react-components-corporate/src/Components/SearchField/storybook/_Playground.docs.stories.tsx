import React from 'react';
import { argTypes } from './config/argTypes';
import { SearchField } from '..';
import { SearchFieldProps } from '../types';

export default {
	title: 'Forms/SearchField',
	component: SearchField,
	argTypes: argTypes,
};

export const Playground = ({ ...args }: SearchFieldProps) => {
	const onSearch = value => {
		console.log(value);
	};

	return (
		<div style={{ width: '200px' }}>
			<SearchField {...args} onSearch={onSearch}></SearchField>
		</div>
	);
};
