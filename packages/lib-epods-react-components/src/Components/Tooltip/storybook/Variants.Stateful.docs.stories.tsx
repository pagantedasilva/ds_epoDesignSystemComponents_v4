import type { Meta, StoryObj } from '@storybook/react';
import { TETHER_PLACEMENT } from 'baseui/layer';
import { ACCESSIBILITY_TYPE, TRIGGER_TYPE } from 'baseui/popover';
import React from 'react';
import { statefulTooltipArgs } from './config/argTypes';
import { StatefulTooltip, StatefulTooltipProps } from './TooltipDoc';

const meta: Meta<StatefulTooltipProps> = {
  title: 'Overlays/Tooltip/Variants/Stateful',
  component: StatefulTooltip,
  argTypes: statefulTooltipArgs,
  render: ({ ...args }: StatefulTooltipProps) => (
    <StatefulTooltip
      {...args}
      content="Tooltip "
      anchor={{ Anchor: 'span', anchorProps: { style: { display: 'inline-block' } } }}
    >
      <div style={{ display: 'inline-block' }}>{args.triggerType?.toUpperCase()} here!</div>
    </StatefulTooltip>
  ),
};
export default meta;
type Story = StoryObj<StatefulTooltipProps>;

export const Stateful: Story = {
  args: {
    accessibilityType: ACCESSIBILITY_TYPE.tooltip,
    placement: TETHER_PLACEMENT.auto,
    showArrow: true,
    triggerType: TRIGGER_TYPE.click,
  },
};
