/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Calendar } from 'baseui/datepicker';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);

	const customOverridesResults = customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps);

	return (
		<Calendar
			{...rest}
			ref={ref}
			overrides={overrides ? mergeOverrides(customOverridesResults, overrides) : customOverridesResults}
		/>
	);
});
