import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { StatefulPanel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Information/Panel/Theme and layout/Animation',
  component: StatefulPanel,

  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Animation = () => {
  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      <StatefulPanel
        title="Panel header"
        renderAll
        overrides={{
          ContentAnimationContainer: {
            style: {
              transition: 'none !important',
            },
          },
          Content: {
            style: {
              transitionBehavior: 'normal !important',
              transitionDuration: '1s !important',
              transitionTimingFunction: 'ease !important',
              transitionDelay: '0s !important',
              transitionProperty: 'opacity !important',
            },
          },
        }}
      >
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};
