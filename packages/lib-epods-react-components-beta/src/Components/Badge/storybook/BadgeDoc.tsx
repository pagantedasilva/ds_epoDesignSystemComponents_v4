import { Badge } from '../index';
import React, { FC, ReactNode } from 'react';
import { IBadgeColors } from '../types';
import { BaseCustomProps } from '../../../Utilities/types/SharedProps';

export interface IPropTypes extends BaseCustomProps {
	theme?: keyof IBadgeColors;
	children?: ReactNode;
}

export const DocBadge: FC<IPropTypes> = props => {
	return <Badge {...props} />;
};

export default React.memo(Badge);
