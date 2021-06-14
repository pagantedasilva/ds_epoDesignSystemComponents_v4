import React from 'react';
import { RadioGroup } from 'baseui/radio';
import { IDummyProps } from './types';
import { radiogroupOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
// import './scss/radio.scss';
// import './scss/checkbox.scss';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { overrides, ...rest } = props;

	return (
		<RadioGroup
			{...rest}
			ref={ref}
			overrides={
				overrides
					? mergeOverrides(radiogroupOverrides(rest) as any, overrides as any)
					: (radiogroupOverrides(rest) as any)
			}
		>
			{props.children}
		</RadioGroup>
	);
});
