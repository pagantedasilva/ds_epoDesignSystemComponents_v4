import React from 'react';
import { Slider, IPropTypes } from './SliderDoc';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Slider/Behaviours/Range',
  component: Slider,
  argTypes: argTypes,
  args: {
    story: 'prod',
    max: 100,
    min: 0,
    kind: 'default',
  },
};

export const Range = (args: IPropTypes) => {
  const [value, setValue] = React.useState([15, 35]);
  return (
    <Slider
      {...args}
      value={value}
      onChange={({ value }) => value && setValue(value)}
      onFinalChange={({ value }) => console.log(value)}
    />
  );
};
