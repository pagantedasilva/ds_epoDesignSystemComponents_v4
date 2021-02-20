import React from 'react';
import { RadioGroup } from 'baseui/radio';
import { IDummyProps } from './types';
import { radiogroupOverrides } from './overrides';

export const View = (props: IDummyProps) => {
	const { overrides, ...rest } = props;

	return (
		<RadioGroup {...rest} overrides={radiogroupOverrides(rest) as any} >
			{props.children}
		</RadioGroup>
	);
};
