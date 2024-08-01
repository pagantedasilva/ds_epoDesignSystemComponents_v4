import React, { useState } from 'react';
import { Drawer, DrawerProps } from '..';
import { Button } from '../../Button';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { ArrowUpward } from '../../../Icons/ArrowUpward';
import { ArrowBack } from '../../../Icons/ArrowBack';
import { ArrowForward } from '../../../Icons/ArrowForward';
import { ArrowDownward } from '../../../Icons/ArrowDownward';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Drawer',
  component: Drawer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  maintitle = 'Title',
  subtitle = 'Subtitle',
  showBackdrop = true,
  ...args
}: DrawerProps) => {
  const [openDrawer1, setOpenDrawer1] = useState(false);
  const [openDrawer2, setOpenDrawer2] = useState(false);
  const [openDrawer3, setOpenDrawer3] = useState(false);
  const [openDrawer4, setOpenDrawer4] = useState(false);
  const [detail, showDetail] = useState(false);
  const spanRef = React.useRef(null);
  return (
    <div className="p-m" style={{ height: '400px', zIndex: 2 }}>
      <Button
        aria-label="anchor top"
        className="m-s"
        onClick={() => {
          setOpenDrawer1(true);
        }}
        startEnhancer={<ArrowUpward size="small" />}
      >
        From top
      </Button>
      <Button
        aria-label="anchor left"
        className="m-s"
        onClick={() => {
          setOpenDrawer2(true);
        }}
        startEnhancer={<ArrowBack size="small" />}
      >
        From left
      </Button>
      <Button
        aria-label="anchor right"
        className="m-s"
        onClick={() => {
          setOpenDrawer3(true);
        }}
        startEnhancer={<ArrowForward size="small" />}
      >
        From right
      </Button>
      <Button
        aria-label="anchor bottom"
        className="m-s"
        onClick={() => {
          setOpenDrawer4(true);
        }}
        startEnhancer={<ArrowDownward size="small" />}
      >
        From bottom
      </Button>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="top"
        isOpen={openDrawer1}
        onClose={() => {
          setOpenDrawer1(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer1(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="left"
        isOpen={openDrawer2}
        onClose={() => {
          setOpenDrawer2(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer2(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="right"
        isOpen={openDrawer3}
        onClose={() => {
          setOpenDrawer3(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer3(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="bottom"
        isOpen={openDrawer4}
        onClose={() => {
          setOpenDrawer4(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer4(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <div ref={spanRef}></div>
    </div>
  );
};
