import { ISmartProps } from './types';
import { StatefulTooltip as StatefullView } from './viewStateful';
import { StatefulPopover, StatefulPopoverProps, Popover, PopoverProps } from '../Popover';
import React from 'react';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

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
	),
);

export const StatelessTooltip = React.forwardRef(
	(
		{ triggerType = 'hover', ignoreBoundary = true, accessibilityType = 'tooltip', isOpen, ...props }: PopoverProps,
		ref: any,
	) => (
		<Popover
			isOpen={isOpen}
			ref={ref}
			triggerType={triggerType}
			accessibilityType={accessibilityType}
			ignoreBoundary={ignoreBoundary}
			{...props}
		/>
	),
);

export const TestTooltip = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Tooltip {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
