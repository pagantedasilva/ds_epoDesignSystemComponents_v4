import React from 'react';
import { IBadgeProps } from './types';
import { View, NotificationBadge } from './view';

export type BadgeProps = Omit<IBadgeProps, 'css'>;

export { BadgeStyles } from './styles';

export const Badge = (props: BadgeProps) => {
	return props.isNotification ? <NotificationBadge {...props} /> : <View {...props}>{props.children}</View>;
};
