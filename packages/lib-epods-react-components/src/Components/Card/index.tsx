import React from 'react';
import { ISmartProps } from './types';
import { View, CardFooter as _CardFooter } from './view';

export type CardProps = ISmartProps;

export const Card = (props: CardProps) => {
	return <View {...props} />;
};

export const CardFooter = _CardFooter;
