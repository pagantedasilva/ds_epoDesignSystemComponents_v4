import React from 'react';

import { ISmartProps as ISmartPropsSttFull } from './typesStateful';
import { StatefulPopover as StatefulView } from './viewStateful';
import { ISmartProps } from './typesStateless';
import { StatelessPopover as StatelessView } from './viewStateless';
import { ACCESSIBILITY_TYPE as _ACCESSIBILITY_TYPE } from './typesStateless';
import { TRIGGER_TYPE as _TRIGGER_TYPE } from './typesStateless';
import { TETHER_PLACEMENT as _TETHER_PLACEMENT } from './typesStateless';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type StatefulPopoverProps = ISmartPropsSttFull;
export type PopoverProps = ISmartProps;

export type ACCESSIBILITY_TYPE = _ACCESSIBILITY_TYPE;
export type TRIGGER_TYPE = _TRIGGER_TYPE;
export type TETHER_PLACEMENT = _TETHER_PLACEMENT;

export const StatefulPopover = React.forwardRef(StatefulView);
export const Popover = React.forwardRef(StatelessView);

export const TestPopover = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Popover {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
