import { Meta, StoryObj } from '@storybook/react';
import { PopoverProps } from 'baseui/popover';
import React from 'react';
import { StatelessTooltip } from '..';
import { StatefulTooltip } from './TooltipDoc';
import { statelessTooltipArgs } from './config/argTypes';

const meta: Meta<PopoverProps> = {
  title: 'Overlays/Tooltip/Variants/Stateless',
  component: StatefulTooltip,
  argTypes: statelessTooltipArgs,
  render: ({ ...args }: PopoverProps) => {
    const [isOpen, setOpen] = React.useState(false);

    return (
      <p className="pl-xl">
        <StatelessTooltip
          {...args}
          content="Tooltips display short messages"
          isOpen={isOpen}
          placement="right"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <span role="button" tabIndex={0}>
            Hover here
          </span>
        </StatelessTooltip>
      </p>
    );
  },
};
export default meta;

type Story = StoryObj<PopoverProps>;
export const Stateless: Story = {
  args: {},
};
