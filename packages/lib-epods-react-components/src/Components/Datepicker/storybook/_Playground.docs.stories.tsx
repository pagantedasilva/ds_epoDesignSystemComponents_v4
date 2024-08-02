import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker, DatepickerProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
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

export const PlaygroundLite = ({ size, formatString, ...args }: DatepickerProps) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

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
        label={
          <>
            Datepicker: <span className="regular">(optional)</span>
          </>
        }
        caption={() => 'caption'}
        size={size}
      >
        <Datepicker
          id="dtp-001"
          {...args}
          size={size}
          //autoFocusCalendar
          trapTabbing
          //minDate={minDate}
          maxDate={maxDate}
          value={value}
          formatString={formatString}
          //@ts-ignore
          onChange={({ date }) => {
            //@ts-ignore
            setValue(Array.isArray(date) ? date : [date]);
            console.log('changed');
          }}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};
