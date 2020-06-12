/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoTextarea = (props: ISmartProps) => {
	return <View {...props} />;
};

export const Textarea = withPermissions(EpoTextarea);
