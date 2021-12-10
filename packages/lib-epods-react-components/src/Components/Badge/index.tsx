import { readFile } from 'fs';
import React from 'react';
import { IBadgeProps } from './types';
import { View } from './view';

export type BadgeProps = IBadgeProps;
export const Badge = React.forwardRef((props: BadgeProps, ref: any) => {
	return (
		<View rootref={ref} {...props}>
			{props.children}
		</View>
	);
});
