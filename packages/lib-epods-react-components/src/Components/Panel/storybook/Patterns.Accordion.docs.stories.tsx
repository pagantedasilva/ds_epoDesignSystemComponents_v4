import React from 'react';

import { Button } from '../../Button';
import { PanelFooter, Panel, StatefulPanel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { ContextMenu, ContextMenuItem, ContextMenuProps, TagSubMenu, useContextMenu } from '../../Contextmenu-next';
import { Paragraph } from '../../Typography';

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
  const title = 'Panel header';

  return (
    <div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
      <StatefulPanel size="compact" rounded="rounded-lg-first" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-0" hideBorderBottom title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>

      <StatefulPanel size="compact" rounded="rounded-lg-last" title={title}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};
