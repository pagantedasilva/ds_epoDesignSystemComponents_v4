/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
//import './styles.scss';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);

	return (
		<Datepicker
			{...rest}
			formatString={props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest),
							overrides as any,
					  )
					: customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest)
			}
		/>
	);
};
