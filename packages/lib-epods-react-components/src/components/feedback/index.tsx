import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoFeedback = (props: EpoType) => {
	return <View {...props} />;
};

export const Feedback = EpoFeedback;
