import { Skeleton } from '../index';
import React, { FC, ReactNode } from 'react';

import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {	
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