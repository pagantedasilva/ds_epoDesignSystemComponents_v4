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
  const range = variant === 'Calendar flyout' && dataType == 'Dates range' ;

  console.clear();
  console.log({ variant });
  console.log({ icon });
  console.log({ dataType });
  console.log({ range });
  const [useCss] = useStyletron();

  return (
    <>
      <BaseDatepicker
        {...rest}
        ref={ref}
        formatString='dd.MM.yyyy'
        value={value}
        clearable={false}
        range={range}
        monthsShown={1}
        // onChange={myOnChange}
        // value={value}
        icon={icon}
        iconPosition="after"
      />
    </>
  );
});
