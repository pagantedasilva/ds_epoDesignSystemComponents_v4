import { Datepicker as BaseDatepicker } from '@epo/epods-react-components/lib/Components/Datepicker';
import React from 'react';
import { calendarFlyoutOverrides, monthYearPickerOverrides } from './overrides';
import { DatePickerProps } from './types';

export const DatePicker = React.forwardRef<HTMLSpanElement, DatePickerProps>((props, ref) => {
  const { variant, dataType, value, ...rest } = props;

  const icon = variant === 'month' ? 'calendar_month' : dataType === 'Dates range' ? 'date_range' : 'today';
  const range = variant === 'flyout' && dataType == 'Dates range';

  return (
    <BaseDatepicker
      ref={ref}
      value={value}
      clearable={false}
      monthsShown={1}
      icon={icon}
      iconPosition="after"
      range={range}
      overrides={variant == 'month' ? monthYearPickerOverrides : calendarFlyoutOverrides(value)}
      {...rest}
    />
  );
});
