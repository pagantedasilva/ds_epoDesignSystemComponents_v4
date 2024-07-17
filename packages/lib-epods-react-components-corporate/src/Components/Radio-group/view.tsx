import { radiogroupOverrides } from '@epo/epods-react-components/src/Components/Radio-group/overrides';
import { mergeOverrides } from 'baseui';
import { RadioGroup } from 'baseui/radio';
import React from 'react';
import { RadioGroupProps } from './types';

export const View = React.forwardRef((props: RadioGroupProps, ref: any) => {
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
