import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { Datepicker, DatepickerProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { FormControl } from '../../Form-control';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Datepicker',
  component: Datepicker,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  required,
  placeholder,
  error,
  positive,
  size,
  formatString,
  warning,
  readOnly,
  disabled,
  password,
  orientation,
  ...args
}: DatepickerProps) => {
  const [value, setValue] = React.useState<Date[]>([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, [formatString, readOnly]);

  const maxDate = new Date(new Date().getFullYear(), +new Date().getMonth() + 1, new Date().getDay());
  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <FormControl
        required={required}
        caption="Optional help text"
        error={error}
        positive={positive}
        disabled={disabled}
        warning={warning}
        size={size}
        label={
          <>
            Datepicker: <span className="regular">(optional)</span>
          </>
        }
      >
        <Datepicker
          id="dtp-001"
          placeholder={placeholder}
          size={size}
          formatString={formatString}
          warning={warning}
          password={password}
          trapTabbing
          maxDate={maxDate}
          value={value}
          readOnly={readOnly}
          onChange={({ date }) => {
            setValue(Array.isArray(date) ? date : [date]);
          }}
          mountNode={ref.current}
          orientation={orientation}
          {...args}
        />
      </FormControl>
    </div>
  );
};
