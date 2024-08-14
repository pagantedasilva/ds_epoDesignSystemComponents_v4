import React from 'react';
import { Slider } from '..';
import { SliderProps } from '../types';

// import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Slider',
  component: Slider,
  argTypes: argTypes,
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
      />
    </div>
  );
};
