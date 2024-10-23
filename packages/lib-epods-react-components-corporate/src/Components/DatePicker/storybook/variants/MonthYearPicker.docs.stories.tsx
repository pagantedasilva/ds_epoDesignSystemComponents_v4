import React from 'react';
import { DatePicker } from '../../index';
import { DatePickerProps } from '../../types';
import { argTypes } from '../config/argTypes';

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
      <DatePicker
        labelText="Label text"
        placeholder="MM.YYYY"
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
        overrides={{
          CalendarContainer: {
            style: {
              display: 'none',
            },
          },
          MonthHeader: {
            style: {
              display: 'none',
            },
          },
        }}
        warningMessage="Warning message"
        {...args}
      />
    </div>
  );
};
