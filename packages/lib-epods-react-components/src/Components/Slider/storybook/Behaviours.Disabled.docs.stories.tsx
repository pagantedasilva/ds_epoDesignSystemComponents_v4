import React from 'react';
import { IPropTypes, Slider } from './SliderDoc';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Slider/Behaviours/Circle Mode Disabled',
  component: Slider,
  argTypes: argTypes,
  args: {
    story: 'prod',
    max: 100,
    min: 0,
    kind: 'circle',
    disabled: true,
  },
};

export const CircleModeDisabled = (args: IPropTypes) => {
  const [value, setValue] = React.useState([15]);
  return (
    <Slider
      {...args}
      value={value}
      onChange={({ value }) => value && setValue(value)}
      onFinalChange={({ value }) => console.log(value)}
    />
  );
};
