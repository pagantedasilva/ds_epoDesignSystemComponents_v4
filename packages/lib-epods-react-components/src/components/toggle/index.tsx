import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from 'hoc';

export const EpoToggle = (props: ISmartProps) => {
	return <View {...props} />;
};

export const Toggle = withPermissions(EpoToggle);
