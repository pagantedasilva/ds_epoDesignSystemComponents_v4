/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

export type TabsProps = ISmartProps & withPermissionsProps;

export const Tabs = (props: TabsProps) => {
	return <View {...props}></View>;
};
