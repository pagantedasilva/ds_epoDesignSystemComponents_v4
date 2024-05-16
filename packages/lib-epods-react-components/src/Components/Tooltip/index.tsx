import React from 'react';
import { Popover, PopoverProps, StatefulPopover, StatefulPopoverProps } from '../Popover';
import { ISmartProps } from './types';
import { StatefulTooltip as StatefulView } from './viewStateful';

export type TooltipProps = Omit<ISmartProps, 'css'>;

export const StatefulTooltip = StatefulView;

export const Tooltip = React.forwardRef(
	(
		{
			triggerType = 'hover',
			ignoreBoundary = true,
			accessibilityType = 'tooltip',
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
							};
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
