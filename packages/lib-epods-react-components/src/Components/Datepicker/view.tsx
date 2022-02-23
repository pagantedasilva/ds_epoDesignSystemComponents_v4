/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';

type EpoType = IDummyProps & withPermissionsProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	const inputOverrides = overrides?.Input ? overrides?.Input : {};
	// const { Input = {}, ...restOverrides } = overrides;

	const customOverridesResults = customOverrides(
		props,
		HTMLAttrs.dataProps,
		HTMLAttrs.ariaProps,
		HTMLAttrs.rest,
		inputOverrides,
	);

	return (
		<Datepicker
			{...rest}
			ref={ref}
			formatString={props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
			overrides={overrides ? mergeOverrides(customOverridesResults, overrides as any) : customOverridesResults}
		/>
	);
});
