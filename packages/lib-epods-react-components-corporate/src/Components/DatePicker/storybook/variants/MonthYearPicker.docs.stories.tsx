import React from 'react';
import { DatePicker } from '../../index';
import { DatePickerProps } from '../../types';
import { argTypes } from '../config/argTypes';
import { FormControl } from '../../../FormControl';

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

  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <FormControl label={'Label text'} error={args.error} caption={args.error && 'Warning message'}>
        <DatePicker
          labelText="Label text"
          placeholder="MM.YYYY"
          variant="month"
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
