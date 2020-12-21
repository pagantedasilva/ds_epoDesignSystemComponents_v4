import React from 'react';
import { IBadgeProps } from './types';
import { View } from './view';

export const Badge: React.FC<IBadgeProps> = (props: IBadgeProps) => {
	return <View {...props}>{props.children}</View>;
};
