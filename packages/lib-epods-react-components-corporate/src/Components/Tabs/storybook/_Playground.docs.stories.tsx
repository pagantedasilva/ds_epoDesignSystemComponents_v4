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
  argTypes,
};

export const PlaygroundLite = (args: TabsProps & { numberOfTabs: number }) => {
  const { numberOfTabs = 5, ...rest } = args;

  const tabItems = Array.from({ length: 10 }, (_, index) => (
    <Tab
      key={index}
      {...(index === 1 && { disabled: true })}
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
      <Paragraph>{`Content ${index + 1}`}</Paragraph>
    </Tab>
  ));

  return (
    <div className="p-l">
      <Tabs {...rest}>{tabItems}</Tabs>
    </div>
  );
};
