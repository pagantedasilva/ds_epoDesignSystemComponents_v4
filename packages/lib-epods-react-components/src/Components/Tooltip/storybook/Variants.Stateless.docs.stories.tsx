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
  title: 'Overlays/Tooltip/Variants/Stateless',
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

export const Stateless = (args: TooltipProps) => {
  const [isOpen, setOpen] = React.useState(false);

  return (
    <p className="pl-xl">
      <StatelessTooltip
        content="Tooltips display short messages"
        isOpen={isOpen}
        placement="right"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <span role="button" tabIndex={0}>
          Click here
        </span>
      </StatelessTooltip>
    </p>
  );
};
