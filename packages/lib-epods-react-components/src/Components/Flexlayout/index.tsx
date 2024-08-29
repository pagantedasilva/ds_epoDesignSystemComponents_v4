import React from 'react';
import { ISmartProps } from './types';
import { EpoFlexlayoutView } from './view';

export type FlexlayoutProps = Omit<ISmartProps, 'css'>;

export const EpoFlexlayout = (props: FlexlayoutProps) => {
  return <EpoFlexlayoutView {...props} />;
};
