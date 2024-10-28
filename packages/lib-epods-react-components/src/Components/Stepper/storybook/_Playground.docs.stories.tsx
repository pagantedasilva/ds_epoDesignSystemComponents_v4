import React from 'react';
import { Stepper } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

import { ISmartProps } from '../types';

export default {
  title: 'Navigation/Stepper',
  component: Stepper,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ activeIndex, model, variant, readOnly, icon, ...args }: ISmartProps) => {
  //const [activeIndex] = React.useState(1);
  const [_activeIndex, _setActiveIndex] = React.useState(1);
  const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
        height: '250px',
      }}
    >
      <Stepper
        model={items}
        onSelect={(event: any) => {
          console.log(event.index);
          _setActiveIndex(event.index);
        }}
        activeIndex={_activeIndex}
        variant={variant}
        icon={icon}
        readOnly={readOnly}
      />
    </div>
  );
};
