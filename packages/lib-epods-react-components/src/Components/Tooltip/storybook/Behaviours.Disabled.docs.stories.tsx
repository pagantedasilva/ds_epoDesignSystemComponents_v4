import React from 'react';
import { StatelessTooltip } from '..';
import { argTypes } from './config/argTypes';

import { Meta, StoryObj } from '@storybook/react';
import { TooltipProps } from 'baseui/tooltip';
import { Button } from '../../Button';

const meta: Meta<TooltipProps> = {
  title: 'Overlays/Tooltip/Behaviours/Tooltip On Disabled Items',
  component: StatelessTooltip,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `
				// When the children item is disabled, we use an StatelessTooltip with an isOpen prop.

			   <span onMouseLeave={() => setOpen(isOpen => !isOpen)} onMouseEnter={() => setOpen(isOpen => !isOpen)}>
				   <StatelessTooltip
					   {...args} content="Tooltips display short messages" isOpen={isOpen}>
					   <Button theme="primary" style={{ pointerEvents: 'none' }} disabled>
						   Hover here
					   </Button>
				   </StatelessTooltip>
			   </span>`,
      },
    },
  },
  argTypes: argTypes,
  render: ({ ...args }: TooltipProps) => {
    StatelessTooltip.displayName = 'StatelessTooltip';
    Button.displayName = 'Button';
    const [isOpen, setOpen] = React.useState(false);

    return (
      /**
       * When the children item is disabled, we use an StatelessTooltip with an isOpen prop.
       * */
      <span onMouseLeave={() => setOpen((isOpen) => !isOpen)} onMouseEnter={() => setOpen((isOpen) => !isOpen)}>
        <StatelessTooltip {...args} content="Tooltips display short messages" isOpen={isOpen}>
          <Button theme="primary" style={{ pointerEvents: 'none' }} disabled>
            Hover here
          </Button>
        </StatelessTooltip>
      </span>
    );
  },
};
export default meta;

type Story = StoryObj<TooltipProps>;
export const TooltipOnDisabledItems: Story = {
  args: {
    placement: 'right',
  },
};
