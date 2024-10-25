import React from 'react';
import { DatePicker } from '../../index';
import { DatePickerProps } from '../../types';
import { argTypes } from '../config/argTypes';
import { FormControl } from '../../../FormControl';
import { CaptionSubcomponent } from '../../captionSubcomponent';

export default {
  title: 'Forms/DatePicker',
  component: DatePicker,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const MonthYearPicker = ({ ...args }: DatePickerProps) => {
  const [value, setValue] = React.useState<Date | null>(null);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (args.autoFill) {
      setValue([new Date()]);
    } else {
      setValue([]);
    }
  }, [args.autoFill]);

  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <FormControl
        label={args.labelText}
        caption={CaptionSubcomponent(args.error, args.warningMessage)}
      >
        <DatePicker
          labelText="Label text"
          placeholder="MM.YYYY"
          variant="Month-year-picker"
          value={value}
          onMonthChange={({ date }) => {
            const selectedDate = Array.isArray(date) ? date[0] : date;
            if (selectedDate) {
              const newDate = new Date(selectedDate);
              setValue(newDate);
            }
          }}
          onYearChange={({ date }) => {
            const selectedDate = Array.isArray(date) ? date[0] : date;
            if (selectedDate) {
              const newDate = new Date(selectedDate);
              setValue(newDate);
            }
          }}
          formatString="MM.yyyy"
          warningMessage="Warning message"
          {...args}
        />
      </FormControl>
    </div>
  );
};
