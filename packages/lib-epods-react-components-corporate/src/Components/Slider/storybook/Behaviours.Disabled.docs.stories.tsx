import React from 'react';
import { Slider } from './SliderDoc';
import { Slider as _Slider } from '..';
// import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
// import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
// import { FormControl } from '../../Form-control';

export default {
  title: 'Forms/Slider/Behaviours/Circle Mode Disabled',
  component: Slider,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const CircleModeDisabled = (args: any) => {
  const [value, setValue] = React.useState([15]);
  return (
    <Slider
      {...args}
      value={value}
      kind="circle"
      disabled
      onChange={({ value }) => value && setValue(value)}
      onFinalChange={({ value }) => console.log(value)}
    />
  );
};
