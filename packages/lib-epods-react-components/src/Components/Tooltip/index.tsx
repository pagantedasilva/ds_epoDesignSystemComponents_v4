import { ISmartProps } from './types';
import { StatefulTooltip as StatefullView } from './viewStateful';
import { StatefulPopover, StatefulPopoverProps } from '../Popover';
import React from 'react';

export type TooltipProps = ISmartProps;

export const StatefulTooltip = StatefullView;

export const Tooltip = React.forwardRef(
	(
		{ triggerType = 'hover', ignoreBoundary = true, accessibilityType = 'tooltip', ...props }: StatefulPopoverProps,
		ref: any,
	) => (
		<StatefulPopover
			ref={ref}
			triggerType={triggerType}
			accessibilityType={accessibilityType}
			ignoreBoundary={ignoreBoundary}
			{...props}
		/>
	),
);
