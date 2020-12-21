import React from 'react';
import { IOpenInterface } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { View } from './view';


type EpoType = ISmartProps;

export const Button = (props: EpoType & IOpenInterface) => {
	const { onClick, ...rest } = props;

	const onClickHandler = (event: Event) => {
		if (onClick) onClick(event as any);
	};

	return <View {...rest} onClick={(event: any) => onClickHandler(event)} />;
};

