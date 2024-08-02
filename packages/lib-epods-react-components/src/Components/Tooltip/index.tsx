import React from 'react';
import { Popover, PopoverProps, StatefulPopover, StatefulPopoverProps } from '../Popover';
import { commonTooltipArrowOverrides, commonTooltipBodyOverrides, commonTooltipInnerOverrides } from './styles';
import { ISmartProps } from './types';
import { StatefulTooltip as StatefullView } from './viewStateful';

export type TooltipProps = Omit<ISmartProps, 'css'>;

export const StatefulTooltip = StatefullView;

export const Tooltip = React.forwardRef(
  (
    {
      triggerType = 'hover',
      ignoreBoundary = true,
      accessibilityType = 'tooltip',
      onMouseEnterDelay = 500,
      ...props
    }: StatefulPopoverProps,
    ref: any
  ) => {
    return (
      <StatefulPopover
        ref={ref}
        triggerType={triggerType}
        accessibilityType={accessibilityType}
        ignoreBoundary={ignoreBoundary}
        onMouseEnterDelay={onMouseEnterDelay}
        dismissOnEsc={true}
        overrides={{
          Body: {
            style: () => {
              return { ...commonTooltipBodyOverrides };
            },
          },
          Inner: {
            style: () => {
              return { ...commonTooltipInnerOverrides };
            },
          },
          Arrow: {
            style: () => {
              return { ...commonTooltipArrowOverrides };
            },
          },
        }}
        {...props}
      />
    );
  }
);

export const StatelessTooltip = React.forwardRef(
  (
    {
      triggerType = 'hover',
      ignoreBoundary = true,
      accessibilityType = 'tooltip',
      isOpen,
      onMouseEnterDelay = 500,
      ...props
    }: PopoverProps,
    ref: any
  ) => (
    <Popover
      isOpen={isOpen}
      ref={ref}
      triggerType={triggerType}
      accessibilityType={accessibilityType}
      ignoreBoundary={ignoreBoundary}
      onMouseEnterDelay={onMouseEnterDelay}
      overrides={{
        Body: {
          style: () => {
            return { ...commonTooltipBodyOverrides };
          },
        },
        Inner: {
          style: () => {
            return { ...commonTooltipInnerOverrides };
          },
        },
        Arrow: {
          style: () => {
            return { ...commonTooltipArrowOverrides };
          },
        },
      }}
      {...props}
    />
  )
);
