import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export const Input = (props: ISmartProps) => {
	const { readonly, disabled, ...rest } = props;
	return <View {...rest} readonly={readonly} disabled={readonly && props.type == 'color' ? true : disabled} />;
};

