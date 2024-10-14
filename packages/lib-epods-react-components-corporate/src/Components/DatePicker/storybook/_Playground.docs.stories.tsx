import React from 'react';
import { DatePicker } from '../index';
import { DatePickerProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/DatePicker',
  component: DatePicker,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: DatePickerProps) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

  const maxDate = new Date(new Date().getFullYear(), +new Date().getMonth() + 1, new Date().getDay());

  const { variant, dataType } = args;

  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <DatePicker
        variant={variant}
        dataType={dataType}
        maxDate={maxDate}
        value={value}
        onChange={({ date }) => {
          setValue(Array.isArray(date) ? date : [date]);
        }}
        // variant={variant} DatePickerText={DatePickerText} position={position}
      />
    </div>
  );
};
