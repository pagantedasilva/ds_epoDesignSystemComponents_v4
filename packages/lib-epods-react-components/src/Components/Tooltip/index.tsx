import React from 'react';
import { Popover, PopoverProps, StatefulPopover, StatefulPopoverProps } from '../Popover';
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
		ref: any,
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
					Inner: {
						style: () => {
							return {
								width: 'unset',
								borderRadius: 'var(--epods--popover-radius)',
								paddingLeft: 'var(--epods--tooltip-padding-left-right)',
								paddingRight: 'var(--epods--tooltip-padding-left-right)',
								paddingTop: 'var(--epods--tooltip-padding-top-bottom)',
								paddingBottom: 'var(--epods--tooltip-padding-top-bottom)'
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
