import React from 'react';

import { Panel } from '..';
import { Accordion } from '../../Accordion';
import { Paragraph } from '../../Typography';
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

export const Accordion_ = () => {
  const title = 'Panel title';

  const placeholder = 'Use this area to add text, images or videos.';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '300px' }}>
      <Paragraph size="compact" className="mb-m">
        To navigate between panel headers with the <strong>Arrow Up / Arrow Down</strong> keys, the panels must be
        wrapped in an <strong>Accordion</strong>. The keyboard navigation between headers is provided by the Accordion
        wrapper — standalone panels can be expanded/collapsed with Enter/Space, but do not support arrow-key navigation
        between them.
      </Paragraph>

      <Accordion size="compact">
        <Panel accordionList title={title}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title}>
          {placeholder}
        </Panel>
      </Accordion>
    </div>
  );
};
