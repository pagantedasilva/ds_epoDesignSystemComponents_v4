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

export const CalendarFlyoutSingleDate = ({ ...args }: DatePickerProps) => {
  const [value, setValue] = React.useState<Date | undefined>();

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
          placeholder="DD.MM.YYYY"
          variant="flyout"
          dataType="Single date"
          value={value}
          onChange={({ date }) => {
            setValue(date);
          }}
          {...args}
        />
      </FormControl>
    </div>
  );
};
