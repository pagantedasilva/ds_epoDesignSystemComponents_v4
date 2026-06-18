import React from 'react';
import { PanelProps, StatefulPanel } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Panel',
  component: StatefulPanel,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ title = 'Panel title', expanded = true, onClick, onKeyDown, ...args }: PanelProps) => {
  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
        height: '250px',
      }}
    >
      <StatefulPanel {...args} title={title}>
        Use this area to add text, images or videos.
      </StatefulPanel>
    </div>
  );
};
