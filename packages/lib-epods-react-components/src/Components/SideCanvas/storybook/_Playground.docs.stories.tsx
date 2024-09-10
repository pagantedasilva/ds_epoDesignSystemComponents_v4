import React, { useState } from 'react';
import { SideCanvas, SideCanvasProps } from '..';
import { Button } from '../../Button';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/SideCanvas',
  component: SideCanvas,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, argTypes),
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
