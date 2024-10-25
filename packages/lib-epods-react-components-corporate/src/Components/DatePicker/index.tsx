import { Datepicker as BaseDatepicker } from '@epo/epods-react-components/src/Components/Datepicker';
import React, { useEffect } from 'react';
import { warningMessageStyle, warningMessageTextStyle } from './styles';
import { DatePickerProps } from './types';
import { calendarFlyoutOverrides, monthYearPickerOverrides } from './overrides';

export const DatePicker = React.forwardRef<HTMLSpanElement, DatePickerProps>((props, ref) => {
  const { variant, children, dataType, placeholder, value, labelText, error, warningMessage, ...rest } = props;

  const icon = variant === 'Month-year-picker' ? 'calendar_month' : 'calendar_cursor';
  const range = variant === 'Calendar flyout' && dataType == 'Dates range';

  return (
    <>
        <BaseDatepicker
          ref={ref}
          labelText={labelText}
          placeholder={placeholder}
          value={value}
          clearable={false}
          monthsShown={1}
          icon={icon}
          iconPosition="after"
          range={range}
          error={error}
          warningMessage={warningMessage}
          overrides={variant == 'Month-year-picker' ? monthYearPickerOverrides : calendarFlyoutOverrides(value)}
          {...rest}
        />
    </>
  );
});
