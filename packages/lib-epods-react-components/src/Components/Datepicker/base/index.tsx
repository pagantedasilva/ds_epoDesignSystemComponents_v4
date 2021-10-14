import React from 'react';
import { Datepicker as BaseUIDatepicker, DatepickerProps as BaseUIDatepickerProps } from 'baseui/datepicker';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentDatepicker = React.forwardRef((props: BaseUIDatepickerProps, ref: any) => {
	return <BaseUIDatepicker ref={ref} {...props} />;
});

export const Datepicker = withOverrides<BaseUIDatepickerProps>(BaseComponentDatepicker, BaseComponentStyling as any);

export type DatepickerProps = BaseUIDatepickerProps;
