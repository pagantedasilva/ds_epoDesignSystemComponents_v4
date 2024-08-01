import React from 'react';
import { TooltipProps } from '..';
import { StatefulTooltip } from './TooltipDoc';

export default {
  title: 'Overlays/Tooltip/Patterns/Define Anchor',
  component: StatefulTooltip,
  argsType: {},
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const DefineAnchor = (args: TooltipProps) => {
  return (
    <StatefulTooltip
      content="Tooltip "
      placement="right"
      anchor={{ Anchor: 'span', anchorProps: { style: { display: 'inline-block' } } }}
    >
      <div style={{ display: 'inline-block' }}>Some text in DIV</div>
    </StatefulTooltip>
  );
};
