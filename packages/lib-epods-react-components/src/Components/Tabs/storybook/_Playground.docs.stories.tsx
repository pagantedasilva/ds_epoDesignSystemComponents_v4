import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Paragraph } from '../../Typography';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { IPropTypes } from './TabsMotionDoc';
import { Tabs } from '..';
import { MIcon } from '../../Icon';
import { SizeType } from '../../Typography/types';

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  disabled,
  reverse,
  headerColor,
  fill,
  size,
  orientation,
  arrows,
  fitTabs,
  initTab,
  activateOnFocus,
  noUnderline,
  tabsAlignment,
}: IPropTypes) => {
  const [activeTab, setActiveTab] = React.useState<React.Key>(0);

  const items = [
    { title: 'First', content: <Paragraph size={size as SizeType}>Content 1</Paragraph>, value: '0' },
    {
      title: (
        <>
          Second
          <MIcon icon="open_in_new" size="small" />
        </>
      ),
      content: <Paragraph size={size as SizeType}>Content 2</Paragraph>,
      value: '1',
    },
    {
      title: (
        <>
          <MIcon icon="open_in_new" size="small" />
          Third
        </>
      ),
      content: <Paragraph size={size as SizeType}>Content 3</Paragraph>,
      value: '2',
    },
  ];

  return (
    <div className="p-m">
      <Tabs
        disabled={disabled}
        activeKey={activeTab}
        onTabChange={(params) => setActiveTab(params.activeKey)}
        items={items}
        reverse={reverse}
        headerColor={headerColor}
        fill={fill}
        size={size}
        orientation={orientation}
        arrows={arrows}
        fitTabs={fitTabs}
        initTab={initTab}
        activateOnFocus={activateOnFocus}
        noUnderline={noUnderline}
        tabsAlignment={tabsAlignment}
      />
    </div>
  );
};

// Fix infinite loop by removing jsx serialization.
PlaygroundLite.parameters = {
  docs: { source: { type: 'code' } },
  jsx: { disable: true },
};
