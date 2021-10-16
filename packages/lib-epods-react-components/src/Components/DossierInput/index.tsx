import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DossierInputProps = ISmartProps;

export const DossierInput = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
