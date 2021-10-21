import React from 'react';
import { Datepicker as BaseUIDatepicker, DatepickerProps as BaseUIDatepickerProps } from 'baseui/datepicker';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

export const Datepicker = withOverrides<BaseUIDatepickerProps>(BaseUIDatepicker, BaseComponentStyling as any);

export type DatepickerProps = BaseUIDatepickerProps;
