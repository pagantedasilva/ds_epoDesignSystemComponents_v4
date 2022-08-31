import React from 'react';
import { ISmartProps } from './types';
import { View, CardFooter as _CardFooter } from './view';

export type CardProps = Omit<ISmartProps, 'css'>;

export const Card = React.forwardRef((props: CardProps, ref: any) => {
	return <View ref={ref} {...props} />;
});

export const CardFooter = _CardFooter;
