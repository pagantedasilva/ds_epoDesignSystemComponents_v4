import React from 'react';
import { IBadgeProps } from './types';
import { withPermissions } from '../../hoc/withPermissions';
import { View } from './view';

export const EpoBadge: React.FC<IBadgeProps> = (props: IBadgeProps) => {
	return <View {...props}>{props.children}</View>;
};
export const Badge = withPermissions(EpoBadge);
