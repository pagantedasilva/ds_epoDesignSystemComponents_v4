import React from 'react';
import { TooltipProps } from '..';
import { StatefulTooltip } from '..';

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
      anchor={{ Anchor: 'h4', anchorProps: { className: 'd-inline-block m-0' } }}
      iconBefore="warning"
    >
      <div style={{ display: 'inline-block' }}>Some text in DIV</div>
    </StatefulTooltip>
  );
};
