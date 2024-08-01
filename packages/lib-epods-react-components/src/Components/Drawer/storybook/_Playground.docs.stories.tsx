import React, { useState } from 'react';
import { Drawer, DrawerProps } from '..';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';

import { ArrowBack } from '@epo/epods-svg-icons/lib/Icons/ArrowBack';
import { ArrowDownward } from '@epo/epods-svg-icons/lib/Icons/ArrowDownward';
import { ArrowForward } from '@epo/epods-svg-icons/lib/Icons/ArrowForward';
import { ArrowUpward } from '@epo/epods-svg-icons/lib/Icons/ArrowUpward';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { playgroundArgTypes } from './config/argTypes';

export default {
  title: 'Overlays/Drawer',
  component: Drawer,
  argTypes: playgroundArgTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, playgroundArgTypes),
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
  const spanRef = React.useRef();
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
