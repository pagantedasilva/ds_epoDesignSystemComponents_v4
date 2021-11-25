import { Badge as BaseBadge } from '../index';
import React, { FC, ReactNode } from 'react';
import { IBadgeColors } from '../types';
import { BaseCustomProps } from '../../../Utilities/types/SharedProps';

export interface IPropTypes extends BaseCustomProps {
	/**
	 * Defines the variant of the component
	 */
	theme?: keyof IBadgeColors;
	/**
	 * Content of the badge
	 */
	children?: ReactNode;
}

export const Badge: FC<IPropTypes> = props => {
	return <BaseBadge {...props} />;
};

export default React.memo(Badge);
