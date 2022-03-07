import React from 'react';
import { ISmartProps } from './types';
import { EpoFlexlayoutView } from './view';

export type FlexlayoutProps = ISmartProps;

export const EpoFlexlayout = (props: ISmartProps) => {
	return <EpoFlexlayoutView {...props} />;
};
