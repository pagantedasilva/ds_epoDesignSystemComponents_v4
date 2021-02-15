import { Skeleton } from '../index';
import React, { FC, ReactNode } from 'react';

/**
 * Skeletons provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {	
	/**
	 * Lets you choose whether the skeleton has an animation
	 */
	animation?: boolean;

	/**
	 * Defines the height of the skeleton root
	 */
	height?: string;

	/**
	 * Defines the number of sub elements in the skeleton root
	 */
	rows?: number;

	/**
	 * Defines the width of the skeleton root
	 */
	width?: string;

	/**
	 * backgroundColor
	 */
	backgroundColor?: string;

	/**
	 * borderRadius
	 */
	borderRadius?: string;

	/**
	 * rowHeight
	 */
	rowHeight?: string;
}

export const DocSkeleton: FC<IPropTypes> = (props) => {
    return (
        <Skeleton {...props} />
    )
}

export default React.memo(Skeleton);