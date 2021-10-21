import React from 'react';
import { Datepicker as BaseUIDatepicker, DatepickerProps as BaseUIDatepickerProps } from 'baseui/datepicker';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentDatepicker = (props: BaseUIDatepickerProps) => {
	return <BaseUIDatepicker {...props} />;
};

export const Datepicker = withOverrides<BaseUIDatepickerProps>(BaseComponentDatepicker, BaseComponentStyling as any);

export type DatepickerProps = BaseUIDatepickerProps;
