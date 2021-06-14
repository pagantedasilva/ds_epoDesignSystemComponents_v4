import React from 'react';
import { RadioGroup } from 'baseui/radio';
import { IDummyProps } from './types';
import { radiogroupOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View = (props: IDummyProps) => {
	const { overrides, rootref, ...rest } = props;

	return (
		<RadioGroup
			{...rest}
			ref={rootref}
			overrides={
				overrides
					? mergeOverrides(radiogroupOverrides(rest) as any, overrides as any)
					: (radiogroupOverrides(rest) as any)
			}
		>
			{props.children}
		</RadioGroup>
	);
};
