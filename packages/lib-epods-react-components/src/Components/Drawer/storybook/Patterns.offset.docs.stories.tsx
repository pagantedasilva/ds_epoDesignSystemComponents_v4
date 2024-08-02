import React, { useState } from 'react';
import { Drawer, DrawerProps } from '..';
import { DrawerSubtitle, DrawerTitle } from '..';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { Textarea } from '../../Textarea';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Overlays/Drawer/Patterns/Offset',
  component: Drawer,
  argTypes: {
    isOpen: { table: { category: 'Control' } },
    anchor: { table: { category: 'Control' } },
    closeable: { table: { category: 'Control' } },
    size: { table: { category: 'Control' } },
    offset: { table: { category: 'Control' } },
    zIndex: { table: { category: 'Control' } },
    showBackdrop: { table: { category: 'Control' } },
    children: { table: { category: 'Content' } },
    maintitle: { table: { category: 'Content' } },
    subtitle: { table: { category: 'Content' } },
    onBackdropClick: { table: { category: 'Events' }, action: 'onBackdropClick' },
    onClose: { table: { category: 'Events' }, action: 'onClose' },
    onEscapeKeyDown: { table: { category: 'Events' }, action: 'onEscapeKeyDown' },
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  decorators: [
    (Story) => (
      <div
        style={{
          //backgroundColor: '#f2f2f2',
          //minHeight: '400px',
          //margin: '-1em',
          //height: '100vh',
          //overflowY: 'hidden',
          zIndex: 3,
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        // type: 'code', // It shows all code of story not only the Drawer definition
      },
      description: {
        // component: ''
      },
    },
  },
};

export const Offset = (args: DrawerProps) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  return (
    <div>
      <Button
        className="m-m"
        onClick={() => {
          setOpenDrawer(true);
        }}
      >
        Open Drawer
      </Button>
      <Drawer
        {...args}
        showBackdrop={false}
        anchor="left"
        offset="100px"
        isOpen={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
      >
        <DrawerTitle>Title</DrawerTitle>
        <DrawerSubtitle>Subtitle</DrawerSubtitle>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
        <Button className="m-m">Got it</Button>
      </Drawer>
    </div>
  );
};
