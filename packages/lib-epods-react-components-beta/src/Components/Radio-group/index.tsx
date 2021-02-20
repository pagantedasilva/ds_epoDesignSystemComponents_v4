import React from 'react';
import { Radio } from '../Radio';
import { IPropTypes } from './storybook/RadioDoc';
import { IItemType, ISmartProps } from './types';
import { View } from './view';

export type RadioProps = IPropTypes;

export const RadioGroup = (props: ISmartProps) => {
	const { items, ...rest } = props;
	return <View {...rest} >
		{items && 
			items.map((item: IItemType, _index: number) => (
				<Radio key={_index} {...item}>
					{item.label}
				</Radio>
			))}
		{props.children}
	</View>;
};
