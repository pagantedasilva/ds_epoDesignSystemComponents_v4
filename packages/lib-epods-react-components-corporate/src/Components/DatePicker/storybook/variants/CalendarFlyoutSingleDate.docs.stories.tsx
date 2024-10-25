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

export const CalendarFlyoutSingleDate = ({ ...args }: DatePickerProps) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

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
          placeholder="DD.MM.YYYY"
          variant="Calendar flyout"
          dataType="Single date"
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
