import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Drawer, DrawerProps, DrawerSubtitle, DrawerTitle } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';
import { useEffect } from '@storybook/addons';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
  title: 'Overlays/Drawer/ThemeAndLayout/Sizes',
  component: Drawer,
  argTypes: {
    ...getStorybookBaseTableConfig,
    ...argTypes,
  },
  decorators: [
    (Story) => (
      <div
        style={{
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
        type: 'code',
        code: `<div>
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
					showBackdrop={showBackdrop}
					anchor="top"
					isOpen={openDrawer}
					onClose={() => {
						setOpenDrawer(false);
					}}
					zIndex={1040}
				>
					<DrawerTitle>Title</DrawerTitle>
					<DrawerSubtitle>Subtitle</DrawerSubtitle>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
					<Button className="m-m">Got it</Button>
				</Drawer>
			</div>`,
      },
      description: {
        // component: ''
      },
    },
  },
};

export const Sizes = ({ showBackdrop = false, ...args }: DrawerProps) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  useEffect(() => {
    setOpenDrawer(args.isOpen);
  }, [args.isOpen]);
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
        showBackdrop={showBackdrop}
        anchor="top"
        isOpen={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
        zIndex={1040}
      >
        <DrawerTitle>Title</DrawerTitle>
        <DrawerSubtitle>Subtitle</DrawerSubtitle>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
        <Button className="m-m">Got it</Button>
      </Drawer>
    </div>
  );
};
