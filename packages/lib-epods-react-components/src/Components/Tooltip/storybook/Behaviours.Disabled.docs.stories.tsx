import React from 'react';
import { StatelessTooltip } from '..';

import { Button } from '../../Button';

export default {
  title: 'Overlays/Tooltip/Behaviours/Tooltip On Disabled Items',
  component: StatelessTooltip,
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
