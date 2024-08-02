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
  title: 'Overlays/Tooltip/Behaviours/Tooltip On Disabled Items',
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

export const TooltipOnDisabledItems = () => {
  const [isOpen, setOpen] = React.useState(false);

  return (
    <span onMouseLeave={() => setOpen((isOpen) => !isOpen)} onMouseEnter={() => setOpen((isOpen) => !isOpen)}>
      <StatelessTooltip content="Tooltips display short messages" isOpen={isOpen} placement="right">
        <Button theme="primary" style={{ pointerEvents: 'none' }} disabled>
          Hover here
        </Button>
      </StatelessTooltip>
    </span>
  );
};
