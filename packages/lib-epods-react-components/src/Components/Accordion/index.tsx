import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type AccordionProps = ISmartProps;

export const Accordion = (props: ISmartProps) => {
	return <View {...props} />;
};
