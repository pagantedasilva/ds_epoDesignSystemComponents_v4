import React, { useState } from 'react';
import { StatefulTooltip } from './TooltipDoc';
import { Link } from '../../Link';
import { TooltipProps } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Tooltip, StatelessTooltip } from '..';

import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { StatefulTooltip as BaseTooltip } from '../base';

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
