import React, { useState } from 'react';
import { PanelFooter, Panel, PanelProps, StatefulPanel } from '..';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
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

export const PlaygroundLite = ({
  title = 'Panel header',
  expanded = true,
  onClick,
  onKeyDown,
  ...args
}: PanelProps) => {
  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
        height: '250px',
      }}
    >
      <StatefulPanel {...args} title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};
