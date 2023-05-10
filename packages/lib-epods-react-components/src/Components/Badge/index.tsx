import React from 'react';
import { IBadgeProps } from './types';
import { View, DotBadge } from './view';

export type BadgeProps = Omit<IBadgeProps, 'css'>;

export { BadgeStyles } from './styles';

export const Badge = React.forwardRef((props: BadgeProps, ref: any) => {
	return props.isDot ? (
		<DotBadge rootref={ref} {...props} />
	) : (
		<View rootref={ref} {...props}>
			{props.children}
		</View>
	);
});
