import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Datepicker as BaseDatepicker } from '@epo/epods-react-components/src/Components/Datepicker';
import React, { useEffect } from 'react';
import { FormControl } from '../FormControl';
import { warningMessageStyle, warningMessageTextStyle } from './styles';
import { DatePickerProps } from './types';

export const DatePicker = React.forwardRef<HTMLSpanElement, DatePickerProps>((props, ref) => {
  const { variant, children, dataType, placeholder, value, labelText, error, warningMessage, ...rest } = props;
  const [useCss] = useStyletron();

  const icon = variant === 'Month-year-picker' ? 'calendar_month' : 'calendar_cursor';
  // const icon = variant === 'Month-year-picker' ? 'calendar_month' : 'calendar_today';
  const range = variant === 'Calendar flyout' && dataType == 'Dates range';

  console.clear();
  console.log('props en corporate');
  console.log({ props });

  const caption = () => {
    if (error) {
      return (
        <div className={useCss(warningMessageStyle)}>
          <MIcon icon="warning" size="var(--epods--font-size-c6)" color="var(--epods--color-corporate-error-text)" />
          <div className={useCss(warningMessageTextStyle)}>{warningMessage}</div>
        </div>
      );
    }
  };

  return (
    <>
      <FormControl label={labelText} caption={caption()}>
        <BaseDatepicker
          ref={ref}
          placeholder={placeholder}
          value={value}
          clearable={false}
          monthsShown={1}
          icon={icon}
          iconPosition="after"
          range={range}
          error={error}
          {...rest}
        />
      </FormControl>
    </>
  );
});
