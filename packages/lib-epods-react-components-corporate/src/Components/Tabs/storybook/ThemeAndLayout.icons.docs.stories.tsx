import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { Tab } from '../../Tab';
import { Tabs } from '..';

export default {
  title: 'Navigation/Tabs/ThemeAndLayout/Icons',
  component: Tabs,
};

export const Icons = () => {
  return (
    <div className="p-l">
      <Tabs>
        <Tab title="Label only">Content 1</Tab>
        <Tab title="Label only">Content 2</Tab>
        <Tab title="Label only">Content 3</Tab>
      </Tabs>

      <div className="mt-l">
        <Tabs>
          <Tab
            title={
              <>
                <MIcon icon="home" size="small" className="mr-xs" />
                With icon
              </>
            }
          >
            Content 1
          </Tab>
          <Tab
            title={
              <>
                <MIcon icon="search" size="small" className="mr-xs" />
                With icon
              </>
            }
          >
            Content 2
          </Tab>
          <Tab
            title={
              <>
                <MIcon icon="settings" size="small" className="mr-xs" />
                With icon
              </>
            }
          >
            Content 3
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};
