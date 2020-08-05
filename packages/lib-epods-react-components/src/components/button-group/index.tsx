import React from 'react';
import { ISmartProps } from './types';
import View from './view';

type EpoType = ISmartProps;

export const ButtonGroup = (props: EpoType) => {
	const { onClick, ...rest } = props;

	const onClickHandler = (event: React.FormEvent<HTMLInputElement>) => {
		if (onClick) onClick(event);
	};

	return <View {...rest} onClick={(event: any) => onClickHandler(event)} />;
};
