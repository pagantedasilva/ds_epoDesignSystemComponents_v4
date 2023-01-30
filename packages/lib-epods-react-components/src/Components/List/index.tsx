import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ListProps = Omit<ISmartProps, 'css'>;

export const List = (props: ListProps) => {
	return <View {...props} />;
};


export { BasicItem, SplitItem, SubListItem } from '../Item'
