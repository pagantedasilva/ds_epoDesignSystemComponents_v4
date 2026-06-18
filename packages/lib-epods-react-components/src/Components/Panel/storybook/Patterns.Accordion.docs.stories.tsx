import React from 'react';

import { Panel, StatefulPanel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Panel/Patterns/Accordion',
  component: Panel,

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

export const Accordion = () => {
  const title = 'Panel title';

  const placeholder = 'Use this area to add text, images or videos.';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <StatefulPanel size="compact" rounded="rounded-first" hideBorderBottom title={title}>
        {placeholder}
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        {placeholder}
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        {placeholder}
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-last" title={title}>
        {placeholder}
      </StatefulPanel>
    </div>
  );
};
