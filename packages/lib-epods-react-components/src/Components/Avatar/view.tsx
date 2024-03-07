import React from 'react';
import { Avatar } from 'baseui/avatar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View = (props: IDummyProps, ref: any) => {
	const { overrides, ...rest } = props;

	const getFirstAndLastName = (name = '') => {
		const nameArr = name.split(' ');
		if (nameArr.length > 1) {
			return nameArr[0] + ' ' + nameArr[nameArr.length - 1];
		}
		return name;
	};

	return (
		<Avatar
			{...rest}
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
			name={getFirstAndLastName(props.name)}
		/>
	);
};
