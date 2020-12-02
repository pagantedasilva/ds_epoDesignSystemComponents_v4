import React from 'react';

import { ISmartProps } from './types';
import View from './view';

import { withPermissionsProps } from '../hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoUpload = (props: EpoType) => {
	return <View {...props} />;
};

export const Upload = EpoUpload;
// export const WCUpload = withStyletron({engine: undefined})(Upload)
