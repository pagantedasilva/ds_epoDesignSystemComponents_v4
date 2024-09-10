import React from 'react';
import { StatelessTooltip, TooltipProps } from '..';
import { StatefulTooltip } from './TooltipDoc';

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
