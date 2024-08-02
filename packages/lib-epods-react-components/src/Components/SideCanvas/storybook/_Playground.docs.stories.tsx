import React, { useState } from 'react';
import { SideCanvas, SideCanvasProps } from '..';
import { Button } from '../../Button';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/SideCanvas',
  component: SideCanvas,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: SideCanvasProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ height: '400px', zIndex: 2 }}>
      <Button onClick={() => setIsOpen(true)}>Open SideCanvas</Button>
      <SideCanvas {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <p>Your content here</p>
        <Button onClick={() => setIsOpen(false)}>Close</Button>
      </SideCanvas>
    </div>
  );
};
