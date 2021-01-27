import React from 'react';
import { IOpenInterface } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonProps = ISmartProps & IOpenInterface;

export const Button = (props: ButtonProps) => {
	const { onClick, ...rest } = props;

	const onClickHandler = (event: Event) => {
		if (onClick) onClick(event as any);
	};

	return <View {...rest} onClick={(event: any) => onClickHandler(event)} />;
};

