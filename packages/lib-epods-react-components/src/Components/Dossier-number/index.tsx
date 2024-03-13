import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DossierNumberProps = Omit<ISmartProps, 'css'>;

export const DossierNumber = React.forwardRef((props: DossierNumberProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
