import { ACCESSIBILITY_TYPE, TRIGGER_TYPE } from 'baseui/popover';
import React from 'react';
import { Popover, PopoverProps, StatefulPopover, StatefulPopoverProps } from '../Popover';
import { ISmartProps } from './types';
import { StatefulTooltip as StatefulView } from './viewStateful';

export type TooltipProps = Omit<ISmartProps, 'css'>;

export const StatefulTooltip = StatefulView;

export const Tooltip = React.forwardRef(
	(
		{
			triggerType = TRIGGER_TYPE.hover,
			ignoreBoundary = true,
			accessibilityType = ACCESSIBILITY_TYPE.tooltip,
			onMouseEnterDelay = 500,
			...props
		}: StatefulPopoverProps,
		ref: any,
	) => {
		return (
			<StatefulPopover
				triggerType={triggerType}
				accessibilityType={accessibilityType}
				ignoreBoundary={ignoreBoundary}
				onMouseEnterDelay={onMouseEnterDelay}
				dismissOnEsc={true}
				overrides={{
					Inner: {
						style: () => {
							return {
								width: 'unset',
								paddingTop: 0,
								paddingBottom: 0,
								height: '30px',
								display: 'flex',
								alignItems: 'center',
							};
						},
					},
					Body: {
						style: () => {
							return { left: '-3px', boxShadow: '0 1px 2px rgba(94, 124, 143, 0.4)' };
						},
					},
				}}
				{...props}
			/>
		);
	},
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
		ref: any,
	) => (
		<Popover
			isOpen={isOpen}
			ref={ref}
			triggerType={triggerType}
			accessibilityType={accessibilityType}
			ignoreBoundary={ignoreBoundary}
			onMouseEnterDelay={onMouseEnterDelay}
			{...props}
		/>
	),
);
