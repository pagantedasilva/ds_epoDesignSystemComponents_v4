import { Badge } from '../index';
import React, { FC, ReactNode } from 'react';
import { IBadgeColors } from '../types';

/**
 * Badges provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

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
