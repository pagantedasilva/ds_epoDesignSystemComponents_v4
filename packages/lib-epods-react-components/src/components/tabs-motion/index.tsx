/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import View from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoTabs = (props: EpoType) => {
	return <View {...props}></View>;
};

export const Tabs = EpoTabs;
