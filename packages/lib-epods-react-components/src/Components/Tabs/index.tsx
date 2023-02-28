/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

export type TabsProps = ISmartProps & withPermissionsProps;

export const Tabs = React.forwardRef((props: TabsProps, ref: any) => {
	return (
		<View
			{...props}
			ref={ref}
			onChange={(e: any) => {
				// We only propagate the event for tab change
				if (props.onChange) {
					e?.activeKey ? props.onChange(e) : e.stopPropagation();
				}
			}}
		/>
	);
});
