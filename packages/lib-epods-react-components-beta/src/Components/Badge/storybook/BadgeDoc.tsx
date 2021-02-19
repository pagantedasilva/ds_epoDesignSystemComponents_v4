import { Badge } from '../index';
import React, { FC, ReactNode } from 'react';
import { IBadgeColors } from '../types';

export interface IPropTypes {
	ariaLabel?: string;
	ariaLabelledby?: string;
	theme?: keyof IBadgeColors;
	children?: ReactNode;
	className?: string;
}

export const DocBadge: FC<IPropTypes> = props => {
	return <Badge {...props} />;
};

export default React.memo(Badge);
