import React from 'react';

import { Button } from '../../Button';
import { Panel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Panel/Theme and layout/Header Actions',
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

export const HeaderActions = () => {
  const [value, setValue] = React.useState(false);

  return (
    <div style={{ width: '500px' }}>
      <Panel
        title="Panel title"
        expanded={value}
        rounded="rounded"
        onChange={(e) => setValue(e.expanded)}
        headerActions={
          <Button theme="tertiary" size="default" onClick={() => alert('Action clicked')}>
            Action
          </Button>
        }
      >
        Use this area to add text, images or videos. The action button in the header is a sibling of the expand/collapse
        toggle, so there are no nested interactive elements.
      </Panel>
    </div>
  );
};
