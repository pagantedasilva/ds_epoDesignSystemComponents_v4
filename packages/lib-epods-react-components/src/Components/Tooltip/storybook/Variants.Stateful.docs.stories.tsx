import type { Meta, StoryObj } from '@storybook/react';
import { TETHER_PLACEMENT } from 'baseui/layer';
import { ACCESSIBILITY_TYPE, TRIGGER_TYPE } from 'baseui/popover';
import React from 'react';
import { Button } from '../../Button';
import { statefulTooltipArgs } from './config/argTypes';
import { StatefulTooltip, StatefulTooltipProps } from './TooltipDoc';

const meta: Meta<StatefulTooltipProps> = {
  title: 'Overlays/Tooltip/Variants/Stateful',
  component: StatefulTooltip,
  argTypes: statefulTooltipArgs,
  render: () => (
    <div className="d-flex gap-l pl-s">
      <div className="d-flex flex-column">
        <span className="pb-s">Trigger type: hover/focus</span>
        <StatefulTooltip content="Tooltip">
          <Button style={{ width: '230px' }} theme="primary">
            Hover/focus tooltip trigger
          </Button>
        </StatefulTooltip>
      </div>
      <div className="d-flex flex-column">
        <span className="pb-s">Trigger type: Click</span>
        <StatefulTooltip triggerType="click" content="Tooltip ">
          <Button style={{ width: '200px' }} theme="primary">
            Click tooltip trigger
          </Button>
        </StatefulTooltip>
      </div>
    </div>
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
