import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { ChipTab } from '../../Tab/index';
import { ChipTabs } from '../index';
import { TabsProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Tabs/Variants',
  component: ChipTabs,
  argTypes: {
    ...argTypes,
    numberOfTabs: {
      control: {
        type: 'number',
        min: 1,
      },
      defaultValue: 10,
    },
  },
  args: {
    story: 'prod',
  },
};

export const TabsChips = ({ numberOfTabs = 10, ...rest }: TabsProps & { numberOfTabs: number }) => {
  const renderTabTitle = (index: number) => {
    const tabIndex = index + 1;
    return index < 6 ? (
      `Tab Item ${tabIndex}`
    ) : (
      <div className="d-flex align-items-center">
        <MIcon icon="image_outline" size="x-small" className="mr-xs" />
        {`Tab Item ${tabIndex}`}
      </div>
    );
  };

  const tabItems = Array.from({ length: numberOfTabs }, (_, index) => (
    <ChipTab key={index} title={renderTabTitle(index)}>
      {`Content ${index + 1}`}
    </ChipTab>
  ));

  return (
    <div className="p-m">
      <ChipTabs {...rest}>{tabItems}</ChipTabs>
    </div>
  );
};
