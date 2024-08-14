import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { ChipTab } from '../../Tab/index';
import { argTypes } from '../../Tag/storybook/config/argTypes';
import { ChipTabs } from '../index';
import { TabsProps } from '../types';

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
      defaultValue: 5,
    },
  },
  args: {
    story: 'prod',
  },
};

export const TabsChips = ({ ...args }: TabsProps & { numberOfTabs: number }) => {
  const { numberOfTabs = 15 } = args;

  const tabItems = Array.from({ length: numberOfTabs }, (_, index) => {
    return (
      <ChipTab
        key={index}
        title={
          index < 6 ? (
            `Tab Item ${index + 1}`
          ) : (
            <>
              <MIcon icon="image_outline" size="x-small" className="mr-xs" />
              {`Tab Item ${index + 1}`}
            </>
          )
        }
      >
        {`Content ${index + 1}`}
      </ChipTab>
    );
  });

  return (
    <div className="p-m">
      <ChipTabs
        initTab={0}
        disabled={args.disabled}
        reverse={args.reverse}
        headerColor={args.headerColor}
        /* fill={args.fill} */
        fill="intrinsic"
        size={args.size}
        orientation={args.orientation}
        arrows={args.arrows}
        fitTabs={args.fitTabs}
        activateOnFocus={args.activateOnFocus}
        noUnderline={args.noUnderline}
      >
        {tabItems}
      </ChipTabs>
    </div>
  );
};
