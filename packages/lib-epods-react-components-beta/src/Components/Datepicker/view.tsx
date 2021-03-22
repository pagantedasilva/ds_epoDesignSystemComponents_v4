/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import './styles.scss';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType) => {
	const { overrides, range, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);

	const DatepickerComponent = () => {
		return (
			<Datepicker
				{...props}
				formatString={props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
				range={range}
				overrides={customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest, range)}
			/>
		);
	};
	return props.displayMode === 1 && props.allowed === false ? null : <DatepickerComponent />;
};
