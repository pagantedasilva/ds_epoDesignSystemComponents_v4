/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker, ORIENTATION } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { enGB } from 'date-fns/locale';

type EpoType = IDummyProps & withPermissionsProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
	const {
		overrides,
		size = 'default',
		formatString,
		locale = enGB,
		clearable,
		value,
		warning,
		readOnly,
		disabled,
		password,
		placeholder,
		orientation,
		...rest
	} = props;
	const HTMLAttrs = getHTMLAttributes(props);
	let InputOverrides = { ...overrides?.Input };
	let localOverrides = overrides;

	// We enforce an Input here. why? I suppose it comes from the legacy code
	if (overrides?.Input) {
		let { Input: any, ...restOverrides } = overrides;
		localOverrides = restOverrides;
	}

	const customOverridesResults = customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, InputOverrides);

	const getFormatString = (format?: string, timestamp?: boolean): string => {
		if (format) return format;
		return timestamp ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy';
	};

	return (
		<>
			<Datepicker
				{...rest}
				ref={ref}
				formatString={getFormatString(formatString, props.timeSelectStart)}
				overrides={overrides ? mergeOverrides(customOverridesResults, localOverrides) : customOverridesResults}
				locale={locale}
				value={value}
				clearable={!!(clearable && value)}
				disabled={readOnly ? true : disabled}
				orientation={orientation === 'horizontal' ? ORIENTATION.horizontal : ORIENTATION.vertical}
			/>
			{formatString}
		</>
	);
});
