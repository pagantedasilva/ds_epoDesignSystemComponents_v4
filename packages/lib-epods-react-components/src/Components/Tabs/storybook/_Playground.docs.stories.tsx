import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { OpenInNew } from '@epo/epods-svg-icons/lib/Icons/OpenInNew';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Tab } from '../../Tab';
import { Paragraph } from '../../Typography';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { IPropTypes, Tabs } from './TabsMotionDoc';
import { MIcon } from '../../Icon';
import { SizeType } from '../../Typography/types';

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args: IPropTypes) => {
  return (
    <div className="p-m">
      <Tabs
        disabled={args.disabled}
        reverse={args.reverse}
        headerColor={args.headerColor}
        fill={args.fill}
        size={args.size}
        orientation={args.orientation}
        arrows={args.arrows}
        fitTabs={args.fitTabs}
        initTab={args.initTab}
        activateOnFocus={args.activateOnFocus}
        noUnderline={args.noUnderline}
      >
        <Tab title="First">
          <Paragraph size={args.size as SizeType}>Content 1</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              Second
              <MIcon icon="open_in_new" size="small" />
            </>
          }
        >
          <Paragraph size={args.size as SizeType}>Content 2</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="open_in_new" size="small" />
              Third
            </>
          }
        >
          <Paragraph size={args.size as SizeType}>Content 3</Paragraph>
        </Tab>
      </Tabs>
    </div>
  );
};
