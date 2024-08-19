/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

export type EpoType = ISmartProps & withPermissionsProps;

export const EpoTab = React.forwardRef((props: EpoType, ref: any) => {
  return <View {...props} ref={ref} />;
});

export const Tab = EpoTab;
