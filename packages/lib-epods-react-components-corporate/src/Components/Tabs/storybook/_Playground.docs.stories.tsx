import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Paragraph } from '@epo/epods-react-components/lib/Components/Typography';
import React from 'react';
import { Tabs } from '..';
import { Tab } from '../../Tab';
import { TabsProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: {
    ...argTypes,
    numberOfTabs: {
      control: {
        type: 'number',
        min: 1,
      },
      defaultValue: 5,
    },
  },
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = (args: TabsProps & { numberOfTabs: number }) => {
  const { numberOfTabs = 5 } = args;

  const tabItems = Array.from({ length: numberOfTabs }, (_, index) => (
    <Tab
      key={index}
      title={
        index < 6 ? (
          `Tab Item ${index + 1}`
        ) : (
          <>
            <MIcon icon="image_outline" size="small" className="mr-xs" />
            {`Tab Item ${index + 1}`}
          </>
        )
      }
    >
      <Paragraph size={args.size}>{`Content ${index + 1}`}</Paragraph>
    </Tab>
  ));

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
        {tabItems}
      </Tabs>
    </div>
  );
};
