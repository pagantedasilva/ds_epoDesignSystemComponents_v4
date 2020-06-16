import React from 'react';
import { Radio as BuiRadio } from 'baseui/radio';
import { ISmartProps } from './types';
import View from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoRadio = (props: EpoType) => {
	return <View {...props} />;
};

export const RadioGroup = EpoRadio;
export const Radio = BuiRadio;
