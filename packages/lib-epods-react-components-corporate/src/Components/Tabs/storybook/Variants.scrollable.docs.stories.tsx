import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { ChipTab, Tab } from '../../Tab';
import { ChipTabs, Tabs } from '..';

export default {
  title: 'Navigation/Tabs/Variants/Scrollable',
  component: Tabs,
};

export const ScrollableTabs = () => {
  return (
    <div className="p-l" style={{ width: '500px' }}>
      <Tabs initTab={4}>
        <Tab title="Tab Item 1">Content 1</Tab>
        <Tab title="Tab Item 2">Content 2</Tab>
        <Tab title="Tab Item 3">Content 3</Tab>
        <Tab title="Tab Item 4">Content 4</Tab>
        <Tab title="Tab Item 5">Content 5</Tab>
        <Tab title="Tab Item 6">Content 6</Tab>
        <Tab title="Tab Item 7">Content 7</Tab>
        <Tab title="Tab Item 8">Content 8</Tab>
        <Tab title="Tab Item 9">Content 9</Tab>
        <Tab title="Tab Item 10">Content 10</Tab>
      </Tabs>
    </div>
  );
};

export const ScrollableChipTabs = () => {
  return (
    <div className="p-l" style={{ width: '400px' }}>
      <ChipTabs initTab={4}>
        <ChipTab title="Chip 1">Content 1</ChipTab>
        <ChipTab title="Chip 2">Content 2</ChipTab>
        <ChipTab title="Chip 3">Content 3</ChipTab>
        <ChipTab title="Chip 4">Content 4</ChipTab>
        <ChipTab title="Chip 5">Content 5</ChipTab>
        <ChipTab title="Chip 6">Content 6</ChipTab>
        <ChipTab title="Chip 7">Content 7</ChipTab>
        <ChipTab title="Chip 8">Content 8</ChipTab>
        <ChipTab title="Chip 9">Content 9</ChipTab>
        <ChipTab title="Chip 10">Content 10</ChipTab>
      </ChipTabs>
    </div>
  );
};

export const ScrollableTabsWithIcons = () => {
  const iconTabs = Array.from({ length: 10 }, (_, i) => (
    <Tab
      key={i}
      title={
        <>
          <MIcon icon="image_outline" size="small" className="mr-xs" />
          {`Tab Item ${i + 1}`}
        </>
      }
    >
      {`Content ${i + 1}`}
    </Tab>
  ));

  return (
    <div className="p-l" style={{ width: '500px' }}>
      <Tabs initTab={4}>{iconTabs}</Tabs>
    </div>
  );
};
