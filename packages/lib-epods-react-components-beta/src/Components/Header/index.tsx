import React from 'react';
import { withPermissions  } from '../../Utilities/hoc/withPermissions';

import { View } from './view';
import { ISmartProps } from './types';

export const EpoHeader = (props: ISmartProps) => {
	return <View {...props}></View>;
};

export const Header = withPermissions(EpoHeader);
