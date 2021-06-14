import React from 'react';
import { ISmartProps } from './types';
import { View, CardFooter as _CardFooter } from './view';

export type CardProps = ISmartProps;

export const Card = React.forwardRef((props: CardProps, ref: any) => {
	return <View viewref={ref} {...props} />;
});

export const CardFooter = _CardFooter;
