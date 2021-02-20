import React from 'react';
import { Checkbox, STYLE_TYPE } from 'baseui/checkbox';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	return (
		<Checkbox {...props} checkmarkType={STYLE_TYPE.toggle_round} overrides={overrides(props) as any}>
			{props.children}
		</Checkbox>
	);
};
