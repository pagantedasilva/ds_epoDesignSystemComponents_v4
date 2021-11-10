import React from 'react';
import { Slider } from 'baseui/slider';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { overrides, ...rest } = props;
	return (
		<Slider
			{...rest}
			persistentThumb
			// ref={ref}  // TODO : not accepted review on the next version
			overrides={
				overrides
					? mergeOverrides(customOverrides(props, ref) as any, overrides as any)
					: (customOverrides(props, ref) as any)
			}
		/>
	);
});
