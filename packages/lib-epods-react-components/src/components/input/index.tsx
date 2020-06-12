import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { withTooltip } from '../../hoc/withTooltip';
import { withStyletron } from 'hoc';

export const EpoInput = (props: ISmartProps) => {
	return <View {...props} />;
};

export const PInput = withPermissions(EpoInput);
export const Input = withTooltip(PInput);
export const StInput = withStyletron(Input);
