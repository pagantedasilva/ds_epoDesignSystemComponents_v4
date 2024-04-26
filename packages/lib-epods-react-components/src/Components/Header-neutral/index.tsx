import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import HeaderDivider from './Components/HeaderDivider';

export type HeaderNeutralProps = Omit<Omit<ISmartProps, 'css'>, '$style'>;

export const HeaderNeutral = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export { HeaderDivider };
