import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Paragraph } from '@epo/epods-react-components/src/Components/Typography';
import React from 'react';
import { Tabs } from '..';
import { Tab } from '../../Tab';
import { TabsProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = (args: TabsProps) => {
  console.log('ESTAMOS EN LA STORY DE LOS TABS');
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
        <Tab title="Tab Item 1">
          <Paragraph size={args.size}>Content 1</Paragraph>
        </Tab>
        <Tab title="Tab Item 2">
          <Paragraph size={args.size}>Content 2</Paragraph>
        </Tab>
        <Tab title="Tab Item 3">
          <Paragraph size={args.size}>Content 3</Paragraph>
        </Tab>
        <Tab title="Tab Item 4">
          <Paragraph size={args.size}>Content 4</Paragraph>
        </Tab>
        <Tab title="Tab Item 5">
          <Paragraph size={args.size}>Content 5</Paragraph>
        </Tab>
        <Tab title="Tab Item 6">
          <Paragraph size={args.size}>Content 6</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 7
            </>
          }
        >
          <Paragraph size={args.size}>Content 7</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 8
            </>
          }
        >
          <Paragraph size={args.size}>Content 8</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 9
            </>
          }
        >
          <Paragraph size={args.size}>Content 9</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 10
            </>
          }
        >
          <Paragraph size={args.size}>Content 10</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 11
            </>
          }
        >
          <Paragraph size={args.size}>Content 11</Paragraph>
        </Tab>
        <Tab
          title={
            <>
              <MIcon icon="image_outline" size="small" className="mr-xs" />
              Tab Item 12
            </>
          }
        >
          <Paragraph size={args.size}>Content 12</Paragraph>
        </Tab>
      </Tabs>
    </div>
  );
};
