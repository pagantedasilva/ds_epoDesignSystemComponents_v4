import React from 'react';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Steps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { ISmartProps } from '../types';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Steps',
  component: Steps,
  argTypes: {
    model: argTypes.model,
    readOnly: argTypes.readOnly,
    variant: argTypes.variant,
    placement: argTypes.placement,
    size: argTypes.size,
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  //defaultIcon,
  model,
  readOnly,
  variant,
  placement,
  size,
  ...args
}: ISmartProps) => {
  console.clear();
  const [activeIndex, setActiveIndex] = React.useState(1);

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <Steps
        model={model}
        readOnly={readOnly}
        variant={variant}
        placement={placement}
        size={size}
        activeIndex={activeIndex}
        onSelect={(e) => setActiveIndex(e.index)}
      />
    </div>
  );
};
