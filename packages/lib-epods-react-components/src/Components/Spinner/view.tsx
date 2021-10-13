import React from 'react';
import { Spinner } from 'baseui/spinner';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';

import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { overrides, presetSize, ...rest } = props;

	return (
		<Spinner
			{...rest}
			overrides={
				overrides
					? mergeOverrides(customOverrides(props) as Overrides<any>, overrides as Overrides<any>)
					: (customOverrides(props) as Overrides<any>)
			}
			ref={ref}
		></Spinner>
	);
});
