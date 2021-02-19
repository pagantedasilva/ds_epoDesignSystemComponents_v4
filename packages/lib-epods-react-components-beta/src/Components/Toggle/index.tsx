import React from 'react';
import { View } from './view';
import { IDummyProps } from './types';

export const Toggle = (props: IDummyProps) => {
	return <View aria-label="toggle" {...props} />;
};
