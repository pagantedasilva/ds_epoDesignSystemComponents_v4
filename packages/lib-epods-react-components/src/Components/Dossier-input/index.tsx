import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DossierInputProps = Omit<ISmartProps, 'css'>;

export const DossierInput = React.forwardRef((props: DossierInputProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
