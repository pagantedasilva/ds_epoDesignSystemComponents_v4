import { ISmartProps } from './types';
import { StatefulTooltip as StatefullView } from './viewStateful';
import { StatefulPopover, StatefulPopoverProps } from '../Popover';
import React from 'react';

export type TooltipProps = ISmartProps;

export const StatefulTooltip = StatefullView;
export const Tooltip = ({
	triggerType = 'hover',
	ignoreBoundary = true,
	accessibilityType = 'tooltip',
	...props
}: StatefulPopoverProps) => (
	<StatefulPopover
		triggerType={triggerType}
		accessibilityType={accessibilityType}
		ignoreBoundary={ignoreBoundary}
		{...props}
	/>
);
