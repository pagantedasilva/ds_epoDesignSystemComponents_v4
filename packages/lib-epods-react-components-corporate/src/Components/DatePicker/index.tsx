import { useStyletron } from '@epo/epods-react-components';
import { Datepicker as BaseDatepicker } from '@epo/epods-react-components/src/Components/Datepicker';
import React from 'react';

export type DatePickerProps = {
  children?: React.ReactNode;
  variant?: 'Calendar flyout' | 'Month-year-picker';
  dataType?: 'Single date' | 'Dates range';
  value?: string | undefined;
} & React.ComponentPropsWithRef<'span'>;

export const DatePicker = React.forwardRef<HTMLSpanElement, DatePickerProps>((props, ref) => {
  const { variant, children, dataType, value, ...rest } = props;

  const icon = variant === 'Month-year-picker' ? 'calendar_month' : 'calendar_cursor';
  const range = variant === 'Calendar flyout' && dataType == 'Dates range';

  return (
    <>
      <BaseDatepicker
        {...rest}
        ref={ref}
        value={value}
        clearable={false}
        range={range}
        monthsShown={1}
        // onChange={myOnChange}
        // value={value}
        icon={icon}
        iconPosition="after"
        formatString="dd.MM.yyyy"
        ///////////////////////////////////////////
        // formatString="yyyy-MM"
        // PARA OCULTAR LOS DIAS
          // overrides={{
          //   CalendarContainer: {
          //     style: () => ({
          //       display: 'none',
          //     }),
          //   },
          //   MonthHeader: {
          //     style: () => ({
          //       display: 'none',
          //     }),
          //   },
          // }}
      />
    </>
  );
});
