import React from 'react';
import { IBadgeProps } from './types';
import { View } from './view';

export type BadgeProps = IBadgeProps;
export const Badge = (props: BadgeProps) => {
	return <View {...props}>{props.children}</View>;
};
