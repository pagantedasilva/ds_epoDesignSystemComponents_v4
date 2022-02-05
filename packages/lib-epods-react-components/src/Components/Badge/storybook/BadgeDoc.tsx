import { Badge as BaseBadge } from '../index';
import React, { FC, ReactNode } from 'react';
import { IBadgeColors, TSize } from '../types';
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
	/**
	 * Defines the variant of the component
	 */
	disabled?: boolean;
	/**
	* Sizes of the badge
	*/
	size?: TSize;
}

export const Badge: FC<IPropTypes> = props => {
	return <BaseBadge {...props} />;
};

export default React.memo(Badge);
