/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
// import './scss/styles.scss';
// import './scss/datepicker.scss';
// import './scss/calendar.scss';
// import './scss/input.scss';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';

type EpoType = IDummyProps & withPermissionsProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	const InputOverrides = { ...overrides?.Input };
	delete overrides?.Input;

	return (
		<Datepicker
			{...rest}
			ref={ref}
			formatString={props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(
								props,
								HTMLAttrs.dataProps,
								HTMLAttrs.ariaProps,
								HTMLAttrs.rest,
								InputOverrides,
							),
							overrides as any,
					  )
					: customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest, InputOverrides)
			}
		/>
	);
});
