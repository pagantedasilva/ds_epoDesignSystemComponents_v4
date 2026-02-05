import React from 'react';
import { Slider, SliderProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Slider',
  component: Slider,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ range, ...args }: SliderProps & { range: boolean }) => {
  const [value, setValue] = React.useState(range ? [5, 8] : [5]);
  return (
    <div className="p-m">
      <Slider
        {...args}
        value={value}
        onChange={({ value }) => value && setValue(value)}
        onFinalChange={({ value }) => setValue(value)}
        aria-label="Volume level"
      />
    </div>
  );
};
