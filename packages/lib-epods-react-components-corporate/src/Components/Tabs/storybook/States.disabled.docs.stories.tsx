import React from 'react';
import { Tab } from '../../Tab';
import { Tabs } from '..';

export default {
  title: 'Navigation/Tabs/States',
  component: Tabs,
};

export const Disabled = () => {
  return (
    <div className="p-l">
      <Tabs>
        <Tab title="Active">Content 1</Tab>
        <Tab title="Disabled" disabled>
          Content 2
        </Tab>
        <Tab title="Default">Content 3</Tab>
        <Tab title="Disabled" disabled>
          Content 4
        </Tab>
      </Tabs>
    </div>
  );
};
