import React from 'react';
import { Checkbox, STYLE_TYPE } from 'baseui/checkbox';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef(({ overrides, ...props }: IDummyProps, ref: any) => {
	return (
		<Checkbox
			{...props}
			ref={ref}
			checkmarkType={STYLE_TYPE.toggle_round}
			overrides={
				overrides // TODO: review as any in customOverrides()
					? mergeOverrides(customOverrides(props) as any, overrides as any)
					: (customOverrides(props) as any)
			}
		>
			{props.children}
		</Checkbox>
	);
});
