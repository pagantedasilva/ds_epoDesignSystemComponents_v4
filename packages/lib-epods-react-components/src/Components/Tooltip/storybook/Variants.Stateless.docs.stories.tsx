import React from 'react';
import { StatelessTooltip, TooltipProps } from '..';
import { StatefulTooltip } from './TooltipDoc';
import { Button, Checkbox } from '../../';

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
    <div className="d-flex pl-s gap-l">
      <Checkbox
        checked={isOpen}
        onChange={() => {
          setOpen(!isOpen);
        }}
      >
        Show Tooltip programatically
      </Checkbox>
      <StatelessTooltip content="Tooltips display short messages" isOpen={isOpen} placement="right">
        <Button theme="primary">Tooltip anchor</Button>
      </StatelessTooltip>
    </div>
  );
};
