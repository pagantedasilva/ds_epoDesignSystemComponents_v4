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

export const CalendarFlyoutDatesRange = ({ ...args }: DatePickerProps) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  const maxDate = new Date(new Date().getFullYear(), +new Date().getMonth() + 1, new Date().getDay());

  React.useEffect(() => {
    if (args.autoFill) {
      const today = new Date();
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(today.getDate() - 7);
      setValue([oneWeekAgo, today]);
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
          placeholder="DD.MM.YYYY - DD.MM.YYYY"
          variant="Calendar flyout"
          dataType="Dates range"
          value={value}
          onChange={({ date }) => {
            setValue(Array.isArray(date) ? date : [date]);
          }}
          warningMessage="Warning message"
          {...args}
        />
      </FormControl>
    </div>
  );
};
