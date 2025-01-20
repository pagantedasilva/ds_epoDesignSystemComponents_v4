import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Label } from '../../Typography';
//import { TimePicker } from 'baseui/timepicker';
import { TimePicker, TimePickerProps } from '../';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';
let date = new Date();

export default {
  title: 'Forms/TimePicker',
  component: TimePicker,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    experimental: true,
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, argTypes),
  },
};

export const Playground = ({ value, onChange, ...args }: TimePickerProps) => {
  const [val, setValue] = React.useState(new Date());

  return (
    <div style={{ maxWidth: '450px', height: '250px' }} className="p-m">
      <Label for="tp-example" className="mb-s">
        Experimental TimePicker:
      </Label>
      <TimePicker id="tp-example" value={val} onChange={(date) => setValue(date)} {...args} />
    </div>
  );
};
